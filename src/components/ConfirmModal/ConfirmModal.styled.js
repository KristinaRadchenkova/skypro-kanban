import styled, { keyframes } from "styled-components";

const overlayFade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const modalPop = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const accentByVariant = (props) =>
  props.$variant === "danger"
    ? props.theme.colors.danger
    : props.theme.colors.primary;

const accentHoverByVariant = (props) =>
  props.$variant === "danger"
    ? props.theme.colors.dangerHover
    : props.theme.colors.primaryHover;

const confirmIsOutline = (props) => props.$emphasis === "cancel";

export const ConfirmOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${(props) => props.theme.colors.overlay};
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  z-index: 1000;
  pointer-events: auto;
  animation: ${overlayFade} 150ms ease-out;
`;

export const ConfirmContainer = styled.div`
  background-color: ${(props) => props.theme.colors.surface};
  border-radius: ${(props) => props.theme.borderRadius.large};
  padding: 30px;
  max-width: 400px;
  width: 100%;
  text-align: center;
  box-shadow: 0px 10px 39px 0px ${(props) => props.theme.colors.shadow};
  border-top: 4px solid
    ${(props) => (props.$variant === "danger" ? props.theme.colors.danger : "transparent")};
  animation: ${modalPop} 180ms ease-out;
`;

export const ConfirmIcon = styled.div`
  width: 52px;
  height: 52px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${(props) => props.theme.borderRadius.circle};
  font-size: 24px;
  line-height: 1;
  background-color: ${(props) =>
    props.$variant === "danger"
      ? props.theme.colors.dangerLight
      : props.theme.colors.primaryLight};
`;

export const ConfirmTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
  color: ${(props) => props.theme.colors.black};
`;

export const ConfirmMessage = styled.p`
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 25px;
  color: ${(props) => props.theme.colors.gray};
  word-break: break-word;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
`;

export const ConfirmButton = styled.button`
  padding: 10px 24px;
  min-width: 120px;
  background-color: ${(props) =>
    confirmIsOutline(props) ? "transparent" : accentByVariant(props)};
  color: ${(props) =>
    confirmIsOutline(props)
      ? accentByVariant(props)
      : props.theme.colors.white};
  border: 1px solid
    ${(props) => (confirmIsOutline(props) ? accentByVariant(props) : "transparent")};
  border-radius: ${(props) => props.theme.borderRadius.small};
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    opacity 0.2s ease;

  &:hover:not(:disabled) {
    ${(props) =>
      confirmIsOutline(props)
        ? `background-color: ${accentByVariant(props)}; color: ${props.theme.colors.surface};`
        : `background-color: ${accentHoverByVariant(props)};`}
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const CancelButton = styled.button`
  padding: 10px 24px;
  min-width: 120px;
  background-color: ${(props) =>
    confirmIsOutline(props) ? props.theme.colors.primary : "transparent"};
  color: ${(props) =>
    confirmIsOutline(props)
      ? props.theme.colors.white
      : props.theme.colors.primary};
  border: 1px solid ${(props) => props.theme.colors.primary};
  border-radius: ${(props) => props.theme.borderRadius.small};
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    opacity 0.2s ease;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.white};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
