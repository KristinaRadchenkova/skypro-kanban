import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./PopBrowse.styled";
import Calendar from "../Calendar/Calendar.jsx";
import ConfirmModal from "../ConfirmModal/ConfirmModal.jsx";
import { ButtonLoader } from "../Loader/Loader";
import { useTasks } from "../../contexts/TaskContext.jsx";
import { notifyError, notifySuccess } from "../../utils/toast";
import { STATUSES, getDateFromTask, isSameDay } from "../../utils/task";
import { normalize, validateDescription } from "../../utils/validation";

const PopBrowse = ({ card, onCardUpdate }) => {
  const navigate = useNavigate();
  const { updateTask, deleteTask } = useTasks();

  const [isEditing, setIsEditing] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(
    card?.status || STATUSES[0],
  );
  const [selectedDate, setSelectedDate] = useState(() => getDateFromTask(card));
  const [description, setDescription] = useState(card?.description || "");
  const [fieldError, setFieldError] = useState("");
  const [error, setError] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);

  useEffect(() => {
    if (!card) return;

    setSelectedStatus(card.status || STATUSES[0]);
    setSelectedDate(getDateFromTask(card));
    setDescription(card.description || "");
    setIsEditing(false);
    setError("");
    setFieldError("");
  }, [card]);

  const isDirty = useMemo(() => {
    if (!isEditing || !card) return false;

    const sameStatus = selectedStatus === (card.status || STATUSES[0]);
    const sameDescription =
      normalize(description) === normalize(card.description);
    const sameDate = card.date ? isSameDay(selectedDate, card.date) : true;

    return !(sameStatus && sameDescription && sameDate);
  }, [card, description, isEditing, selectedDate, selectedStatus]);

  if (!card) return null;

  const resetEditForm = () => {
    setSelectedStatus(card.status || STATUSES[0]);
    setSelectedDate(getDateFromTask(card));
    setDescription(card.description || "");
    setIsEditing(false);
    setError("");
    setFieldError("");
  };

  const handleClose = (event) => {
    event?.preventDefault?.();

    if (isEditing && isDirty) {
      setIsCloseModalOpen(true);
      return;
    }

    navigate("/");
  };

  const handleCloseWithoutSaving = () => {
    setIsCloseModalOpen(false);
    navigate("/");
  };

  const handleEditClick = () => {
    setIsEditing(true);
    setError("");
    setFieldError("");
  };

  const handleStatusSelect = (status) => {
    setSelectedStatus(status);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);

    if (fieldError) {
      setFieldError("");
    }
  };

  const handleSave = async () => {
    const descriptionError = validateDescription(description);

    if (descriptionError) {
      setFieldError(descriptionError);
      return;
    }

    const trimmedDescription = normalize(description);

    setIsUpdating(true);
    setError("");
    setFieldError("");

    try {
      await updateTask(card._id, {
        title: card.title,
        topic: card.topic,
        theme: card.topic,
        status: selectedStatus,
        date: selectedDate.toISOString(),
        description: trimmedDescription,
      });

      if (onCardUpdate) {
        onCardUpdate({
          status: selectedStatus,
          date: selectedDate,
          description: trimmedDescription,
          topic: card.topic,
        });
      }

      setIsEditing(false);
      notifySuccess("Изменения сохранены");
    } catch (err) {
      const message = err.message || "Ошибка при обновлении задачи";
      setError(message);
      notifyError(message);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      setIsCancelModalOpen(true);
      return;
    }

    resetEditForm();
  };

  const handleCancelConfirm = () => {
    setIsCancelModalOpen(false);
    resetEditForm();
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    setError("");

    try {
      await deleteTask(card._id);
      setIsDeleteModalOpen(false);
      notifySuccess("Задача удалена");
      navigate("/");
    } catch (err) {
      const message = err.message || "Ошибка при удалении задачи";
      setError(message);
      notifyError(message);
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
    }
  };

  return (
    <S.PopBrowseContainer id="popBrowse">
      <S.PopBrowseWrapper>
        <S.PopBrowseBlock>
          <S.PopBrowseContent>
            <S.PopBrowseTopBlock>
              <S.PopBrowseTitle>{card.title}</S.PopBrowseTitle>
              <S.CategoryBadge
                $color={
                  card.topic === "Web Design"
                    ? "orange"
                    : card.topic === "Research"
                      ? "green"
                      : "purple"
                }
              >
                {card.topic}
              </S.CategoryBadge>
            </S.PopBrowseTopBlock>

            {error && <S.ErrorMessage role="alert">{error}</S.ErrorMessage>}

            <S.StatusSection>
              <S.SectionLabel>Статус</S.SectionLabel>
              {isEditing ? (
                <S.StatusList>
                  {STATUSES.map((status) => (
                    <S.StatusItem
                      key={status}
                      $isActive={selectedStatus === status}
                      $isClickable
                      onClick={() => handleStatusSelect(status)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleStatusSelect(status);
                        }
                      }}
                    >
                      {status}
                    </S.StatusItem>
                  ))}
                </S.StatusList>
              ) : (
                <S.StatusItem $isActive $isClickable={false}>
                  {card.status}
                </S.StatusItem>
              )}
            </S.StatusSection>

            <S.ContentSection>
              <S.DescriptionSection>
                <S.SectionLabel>Описание задачи</S.SectionLabel>
                {isEditing ? (
                  <>
                    <S.FormBrowseTextarea
                      name="description"
                      placeholder="Введите описание задачи..."
                      value={description}
                      onChange={handleDescriptionChange}
                      disabled={isUpdating}
                      $hasError={Boolean(fieldError)}
                      aria-invalid={Boolean(fieldError)}
                    />
                    {fieldError && <S.FieldError>{fieldError}</S.FieldError>}
                  </>
                ) : (
                  <S.DescriptionText>
                    {card.description || "Нет описания"}
                  </S.DescriptionText>
                )}
              </S.DescriptionSection>

              <S.CalendarSection>
                <Calendar
                  mode={isEditing ? "edit" : "view"}
                  selectedDate={selectedDate}
                  onDateSelect={handleDateSelect}
                />
              </S.CalendarSection>
            </S.ContentSection>

            <S.Footer>
              <S.ButtonGroupLeft>
                {isEditing ? (
                  <>
                    <S.OutlineButton
                      type="button"
                      onClick={handleSave}
                      disabled={isUpdating}
                    >
                      {isUpdating ? (
                        <>
                          Сохранение
                          <ButtonLoader withText color="primary" />
                        </>
                      ) : (
                        "Сохранить"
                      )}
                    </S.OutlineButton>
                    <S.OutlineButton
                      type="button"
                      onClick={handleCancel}
                      disabled={isUpdating}
                    >
                      Отменить
                    </S.OutlineButton>
                  </>
                ) : (
                  <S.OutlineButton type="button" onClick={handleEditClick}>
                    Редактировать задачу
                  </S.OutlineButton>
                )}
                <S.OutlineButton
                  type="button"
                  onClick={handleDeleteClick}
                  disabled={isDeleting || isUpdating}
                >
                  {isDeleting ? "Удаление..." : "Удалить задачу"}
                </S.OutlineButton>
              </S.ButtonGroupLeft>
              <S.PrimaryButton type="button" onClick={handleClose}>
                Закрыть
              </S.PrimaryButton>
            </S.Footer>
          </S.PopBrowseContent>
        </S.PopBrowseBlock>
      </S.PopBrowseWrapper>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
        title="Удаление задачи"
        message={`Задача «${card.title}» будет удалена безвозвратно. Отменить это действие нельзя.`}
        confirmText="Удалить"
        cancelText="Отмена"
        variant="danger"
        icon="🗑"
        isLoading={isDeleting}
      />

      <ConfirmModal
        isOpen={isCancelModalOpen}
        onConfirm={handleCancelConfirm}
        onCancel={() => setIsCancelModalOpen(false)}
        title="Отменить изменения?"
        message="Несохранённые изменения будут потеряны."
        confirmText="Отменить изменения"
        cancelText="Продолжить редактирование"
        variant="danger"
        icon="↩"
        emphasize="cancel"
      />

      <ConfirmModal
        isOpen={isCloseModalOpen}
        onConfirm={handleCloseWithoutSaving}
        onCancel={() => setIsCloseModalOpen(false)}
        title="Закрыть без сохранения?"
        message="В задаче есть несохранённые изменения. Если закрыть окно сейчас, они не сохранятся."
        confirmText="Выйти без сохранения"
        cancelText="Остаться"
        variant="danger"
        icon="⚠"
        emphasize="cancel"
      />
    </S.PopBrowseContainer>
  );
};

export default PopBrowse;
