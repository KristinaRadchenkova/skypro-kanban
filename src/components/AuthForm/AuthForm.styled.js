import { Link } from "react-router-dom";
import styled from "styled-components";

export const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background-color: ${(props) => props.theme.colors.mainBackground};
`;

export const AuthBlock = styled.div`
  width: 100%;
  max-width: 400px;
  padding: 40px 30px;
  background-color: ${(props) => props.theme.colors.surface};
  border-radius: ${(props) => props.theme.borderRadius.large};
  box-shadow: 0px 10px 39px 0px ${(props) => props.theme.colors.shadow};
`;

export const AuthTitle = styled.h2`
  font-size: 24px;
  font-weight: ${(props) => props.theme.typography.fontWeight.semiBold};
  margin-bottom: 30px;
  text-align: center;
  color: ${(props) => props.theme.colors.black};
`;

export const AuthFormTag = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
`;

export const Label = styled.label`
  font-size: 13px;
  color: ${(props) => props.theme.colors.gray};
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px;
  background: ${(props) => props.theme.colors.inputBackground};
  border: 0.7px solid
    ${(props) =>
      props.$hasError ? props.theme.colors.danger : props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.medium};
  font-size: 14px;
  color: ${(props) => props.theme.colors.black};
  outline: none;
  transition:
    border-color 200ms ease,
    box-shadow 200ms ease;

  &::placeholder {
    color: ${(props) => props.theme.colors.gray};
  }

  &:focus {
    border-color: ${(props) =>
      props.$hasError ? props.theme.colors.danger : props.theme.colors.primary};
    box-shadow: 0 0 0 3px
      ${(props) =>
        props.$hasError
          ? props.theme.colors.dangerLight
          : props.theme.colors.primaryLight};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const FieldError = styled.span`
  font-size: 12px;
  color: ${(props) => props.theme.colors.danger};
`;

export const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  background-color: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.white};
  border: none;
  border-radius: ${(props) => props.theme.borderRadius.small};
  font-size: 16px;
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  transition: background-color 200ms ease;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primaryHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const FormGroup = styled.div`
  text-align: center;

  p {
    color: ${(props) => props.theme.colors.gray};
    font-size: 14px;
  }
`;

export const AuthSwitchLink = styled(Link)`
  color: ${(props) => props.theme.colors.primary};
  text-decoration: none;
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};

  &:hover {
    text-decoration: underline;
  }
`;

export const ErrorBox = styled.div`
  background-color: ${(props) => props.theme.colors.dangerLight};
  color: ${(props) => props.theme.colors.danger};
  padding: 10px;
  border-radius: ${(props) => props.theme.borderRadius.small};
  margin-bottom: 20px;
  font-size: 14px;
  text-align: center;
`;
