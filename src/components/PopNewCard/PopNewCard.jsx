import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./PopNewCard.styled";
import Calendar from "../Calendar/Calendar.jsx";
import ConfirmModal from "../ConfirmModal/ConfirmModal.jsx";
import { useTasks } from "../../contexts/TaskContext.jsx";

const PopNewCard = () => {
  const navigate = useNavigate();
  const { createTask } = useTasks();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    theme: "Web Design",
    status: "Без статуса",
    date: new Date(),
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const hasUnsavedData =
    formData.title.trim().length > 0 || formData.description.trim().length > 0;

  const handleClose = (e) => {
    e.preventDefault();
    if (hasUnsavedData && !isSubmitting) {
      setIsCancelModalOpen(true);
      return;
    }
    navigate("/");
  };

  const handleCloseConfirm = () => {
    setIsCancelModalOpen(false);
    navigate("/");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleThemeSelect = (theme) => {
    setFormData((prev) => ({ ...prev, theme }));
  };

  const handleDateSelect = (date) => {
    setFormData((prev) => ({ ...prev, date }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Введите название задачи");
      return;
    }

    if (formData.title.trim().length < 3) {
      setError("Название задачи должно содержать минимум 3 символа");
      return;
    }

    setIsSubmitting(true);

    try {
      const taskData = {
        title: formData.title.trim(),
        description: formData.description.trim() || " ",
        topic: formData.theme,
        status: formData.status,
        date: formData.date.toISOString(),
      };

      await createTask(taskData);
      navigate("/");
    } catch (err) {
      setError(err.message || "Ошибка при создании задачи");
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
            <S.PopNewCardClose href="#" onClick={handleClose}>
              ✕
            </S.PopNewCardClose>
            {error && <S.ErrorMessage>{error}</S.ErrorMessage>}
            <S.PopNewCardWrap>
              <S.PopNewCardForm id="formNewCard" onSubmit={handleSubmit}>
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
                    autoFocus
                    disabled={isSubmitting}
                  />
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
                  />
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
                <S.CategoryTheme
                  $color="orange"
                  $isActive={formData.theme === "Web Design"}
                  onClick={() => handleThemeSelect("Web Design")}
                >
                  <p>Web Design</p>
                </S.CategoryTheme>
                <S.CategoryTheme
                  $color="green"
                  $isActive={formData.theme === "Research"}
                  onClick={() => handleThemeSelect("Research")}
                >
                  <p>Research</p>
                </S.CategoryTheme>
                <S.CategoryTheme
                  $color="purple"
                  $isActive={formData.theme === "Copywriting"}
                  onClick={() => handleThemeSelect("Copywriting")}
                >
                  <p>Copywriting</p>
                </S.CategoryTheme>
              </S.CategoriesThemes>
            </S.CategoriesBlock>
            <S.Footer>
              <S.PrimaryButton
                type="submit"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Создание..." : "Создать задачу"}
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
