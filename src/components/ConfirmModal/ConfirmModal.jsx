import { useEffect, useRef } from "react";
import * as S from "./ConfirmModal.styled";

/**
 * Универсальное модальное окно подтверждения.
 *
 * Props:
 * - isOpen: boolean — показывать ли окно
 * - title, message — заголовок и текст
 * - confirmText, cancelText — подписи кнопок
 * - variant: "primary" | "danger" — стиль кнопки подтверждения
 * - isLoading — блокирует кнопки и закрытие, пока идёт запрос
 * - icon — эмодзи-иконка в кружке
 * - onConfirm, onCancel — обработчики
 */
const ConfirmModal = ({
  isOpen,
  onConfirm,
  onCancel,
  title = "Подтверждение",
  message = "Вы уверены?",
  confirmText = "Да",
  cancelText = "Нет",
  variant = "primary",
  isLoading = false,
  icon = "❓",
  emphasize = "confirm",
}) => {
  const containerRef = useRef(null);
  const cancelButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isLoading) {
        e.preventDefault();
        onCancel?.();
        return;
      }

      if (e.key !== "Tab") return;

      const focusable = containerRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    cancelButtonRef.current?.focus();

    const scrollTop = window.scrollY;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      window.scrollTo(0, scrollTop);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, isLoading, onCancel]);

  if (!isOpen) return null;

  const handleOverlayClick = () => {
    if (!isLoading) onCancel?.();
  };

  return (
    <S.ConfirmOverlay onClick={handleOverlayClick}>
      <S.ConfirmContainer
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmModalTitle"
        aria-describedby="confirmModalMessage"
        $variant={variant}
      >
        <S.ConfirmIcon $variant={variant} aria-hidden="true">
          {icon}
        </S.ConfirmIcon>
        <S.ConfirmTitle id="confirmModalTitle">{title}</S.ConfirmTitle>
        <S.ConfirmMessage id="confirmModalMessage">{message}</S.ConfirmMessage>
        <S.ButtonGroup>
          <S.ConfirmButton
            type="button"
            $variant={variant}
            $emphasis={emphasize}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Подождите..." : confirmText}
          </S.ConfirmButton>
          <S.CancelButton
            ref={cancelButtonRef}
            type="button"
            $emphasis={emphasize}
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelText}
          </S.CancelButton>
        </S.ButtonGroup>
      </S.ConfirmContainer>
    </S.ConfirmOverlay>
  );
};

export default ConfirmModal;
