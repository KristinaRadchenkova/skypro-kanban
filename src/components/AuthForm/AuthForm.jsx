import * as S from "./AuthForm.styled";

const AuthCard = ({ title, error, footer, children }) => (
  <S.AuthContainer>
    <S.AuthBlock>
      <S.AuthTitle>{title}</S.AuthTitle>
      {error && <S.ErrorBox role="alert">{error}</S.ErrorBox>}
      {children}
      {footer && <S.FormGroup>{footer}</S.FormGroup>}
    </S.AuthBlock>
  </S.AuthContainer>
);

export const AuthInput = ({ id, label, error = "", ...props }) => (
  <S.InputGroup>
    <S.Label htmlFor={id}>{label}</S.Label>
    <S.Input
      id={id}
      $hasError={Boolean(error)}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
    {error && <S.FieldError id={`${id}-error`}>{error}</S.FieldError>}
  </S.InputGroup>
);

export {
  AuthFormTag,
  AuthSwitchLink,
  ErrorBox,
  FieldError,
  FormGroup,
  Input,
  InputGroup,
  Label,
  SubmitButton,
} from "./AuthForm.styled";

export default AuthCard;
