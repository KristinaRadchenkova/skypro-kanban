import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./PopNewCard.styled";
import Calendar from "../Calendar/Calendar.jsx";
import ConfirmModal from "../ConfirmModal/ConfirmModal.jsx";
import { ButtonLoader } from "../Loader/Loader";
import { useTasks } from "../../contexts/TaskContext.jsx";
import { notifyError, notifySuccess } from "../../utils/toast";
import { TOPIC_THEMES, TOPICS } from "../../utils/task";
import {
  normalize,
  validateDescription,
  validateTitle,
} from "../../utils/validation";

const PopNewCard = () => {
  const navigate = useNavigate();
  const { createTask } = useTasks();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    theme: TOPICS[0],
    status: "Без статуса",
    date: new Date(),
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const hasUnsavedData =
    normalize(formData.title).length > 0 ||
    normalize(formData.description).length > 0;

  const handleClose = (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (hasUnsavedData) {
      setIsCancelModalOpen(true);
      return;
    }

    navigate("/");
  };

  const handleCloseConfirm = () => {
    setIsCancelModalOpen(false);
    navigate("/");
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleThemeSelect = (theme) => {
    setFormData((prev) => ({ ...prev, theme }));
  };

  const handleDateSelect = (date) => {
    setFormData((prev) => ({ ...prev, date }));
  };

  const validate = () => {
    const errors = {
      title: validateTitle(formData.title),
      description: validateDescription(formData.description),
    };
    const actualErrors = Object.fromEntries(
      Object.entries(errors).filter(([, message]) => message),
    );

    setFieldErrors(actualErrors);

    return Object.keys(actualErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await createTask({
        title: normalize(formData.title),
        description: normalize(formData.description),
        topic: formData.theme,
        status: formData.status,
        date: formData.date.toISOString(),
      });

      notifySuccess("Задача создана");
      navigate("/");
    } catch (err) {
      const message = err.message || "Ошибка при создании задачи";
      setError(message);
      notifyError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <S.PopNewCardContainer id="popNewCard">
      <S.PopNewCardWrapper>
        <S.PopNewCardBlock>
          <S.PopNewCardContent>
            <S.PopNewCardTitle>Создание задачи</S.PopNewCardTitle>
            <S.PopNewCardClose
              href="#"
              onClick={handleClose}
              aria-label="Закрыть окно создания задачи"
            >
              ✕
            </S.PopNewCardClose>
            {error && <S.ErrorMessage role="alert">{error}</S.ErrorMessage>}
            <S.PopNewCardWrap>
              <S.PopNewCardForm
                id="formNewCard"
                onSubmit={handleSubmit}
                noValidate
              >
                <S.FormNewBlock>
                  <S.FormNewLabel htmlFor="formTitle">
                    Название задачи
                  </S.FormNewLabel>
                  <S.FormNewInput
                    type="text"
                    name="title"
                    id="formTitle"
                    placeholder="Введите название задачи..."
                    value={formData.title}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    $hasError={Boolean(fieldErrors.title)}
                    aria-invalid={Boolean(fieldErrors.title)}
                    autoFocus
                  />
                  {fieldErrors.title && (
                    <S.FieldError>{fieldErrors.title}</S.FieldError>
                  )}
                </S.FormNewBlock>
                <S.FormNewBlock>
                  <S.FormNewLabel htmlFor="textArea">
                    Описание задачи
                  </S.FormNewLabel>
                  <S.FormNewTextarea
                    name="description"
                    id="textArea"
                    placeholder="Введите описание задачи..."
                    value={formData.description}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    $hasError={Boolean(fieldErrors.description)}
                    aria-invalid={Boolean(fieldErrors.description)}
                  />
                  {fieldErrors.description && (
                    <S.FieldError>{fieldErrors.description}</S.FieldError>
                  )}
                </S.FormNewBlock>
              </S.PopNewCardForm>
              <Calendar
                mode="new"
                selectedDate={formData.date}
                onDateSelect={handleDateSelect}
              />
            </S.PopNewCardWrap>
            <S.CategoriesBlock>
              <S.CategoriesTitle>Категория</S.CategoriesTitle>
              <S.CategoriesThemes>
                {TOPICS.map((topic) => (
                  <S.CategoryTheme
                    key={topic}
                    $color={TOPIC_THEMES[topic]}
                    $isActive={formData.theme === topic}
                    onClick={() => handleThemeSelect(topic)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleThemeSelect(topic);
                      }
                    }}
                  >
                    <p>{topic}</p>
                  </S.CategoryTheme>
                ))}
              </S.CategoriesThemes>
            </S.CategoriesBlock>
            <S.Footer>
              <S.PrimaryButton
                type="submit"
                form="formNewCard"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    Создание
                    <ButtonLoader withText />
                  </>
                ) : (
                  "Создать задачу"
                )}
              </S.PrimaryButton>
            </S.Footer>
          </S.PopNewCardContent>
        </S.PopNewCardBlock>
      </S.PopNewCardWrapper>

      <ConfirmModal
        isOpen={isCancelModalOpen}
        onConfirm={handleCloseConfirm}
        onCancel={() => setIsCancelModalOpen(false)}
        title="Отменить создание задачи?"
        message="Введённые данные не сохранятся, форма будет очищена."
        confirmText="Отменить создание"
        cancelText="Продолжить заполнение"
        variant="danger"
        icon="⚠"
        emphasize="cancel"
      />
    </S.PopNewCardContainer>
  );
};

export default PopNewCard;
