import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthCard, { AuthInput } from "../components/AuthForm/AuthForm";
import {
  AuthFormTag,
  AuthSwitchLink,
  SubmitButton,
} from "../components/AuthForm/AuthForm.styled";
import { ButtonLoader } from "../components/Loader/Loader";
import { useAuth } from "../contexts/AuthContext";
import { notifyError, notifySuccess } from "../utils/toast";
import {
  normalize,
  validateLogin,
  validateName,
  validatePassword,
} from "../utils/validation";

const RegisterPage = () => {
  const [form, setForm] = useState({
    login: "",
    name: "",
    password: "",
    confirmPassword: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { register: authRegister } = useAuth();

  const validate = () => {
    const errors = {
      login: validateLogin(form.login),
      name: validateName(form.name),
      password: validatePassword(form.password),
      confirmPassword:
        form.password !== form.confirmPassword ? "Пароли не совпадают" : "",
    };
    const actualErrors = Object.fromEntries(
      Object.entries(errors).filter(([, message]) => message),
    );

    setFieldErrors(actualErrors);

    return Object.keys(actualErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const { value } = event.target;

    setForm((prevForm) => ({ ...prevForm, [field]: value }));

    if (fieldErrors[field]) {
      setFieldErrors((prevErrors) => ({ ...prevErrors, [field]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    if (!validate()) return;

    setIsLoading(true);

    try {
      await authRegister(
        normalize(form.login),
        normalize(form.name),
        form.password,
      );
      notifySuccess("Регистрация прошла успешно");
      navigate("/", { replace: true });
    } catch (err) {
      const message =
        err.message || "Ошибка при регистрации. Попробуйте другой логин.";
      setFormError(message);
      notifyError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard
      title="Регистрация"
      error={formError}
      footer={
        <p>
          Уже есть аккаунт? <AuthSwitchLink to="/login">Войти</AuthSwitchLink>
        </p>
      }
    >
      <AuthFormTag onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="login"
          label="Логин"
          type="text"
          placeholder="Минимум 3 символа"
          value={form.login}
          onChange={handleChange("login")}
          error={fieldErrors.login}
          disabled={isLoading}
          autoComplete="username"
        />
        <AuthInput
          id="name"
          label="Имя"
          type="text"
          placeholder="Как вас зовут"
          value={form.name}
          onChange={handleChange("name")}
          error={fieldErrors.name}
          disabled={isLoading}
          autoComplete="name"
        />
        <AuthInput
          id="password"
          label="Пароль"
          type="password"
          placeholder="Минимум 4 символа, без пробелов"
          value={form.password}
          onChange={handleChange("password")}
          error={fieldErrors.password}
          disabled={isLoading}
          autoComplete="new-password"
        />
        <AuthInput
          id="confirmPassword"
          label="Подтверждение пароля"
          type="password"
          placeholder="Повторите пароль"
          value={form.confirmPassword}
          onChange={handleChange("confirmPassword")}
          error={fieldErrors.confirmPassword}
          disabled={isLoading}
          autoComplete="new-password"
        />
        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              Регистрация
              <ButtonLoader withText />
            </>
          ) : (
            "Зарегистрироваться"
          )}
        </SubmitButton>
      </AuthFormTag>
    </AuthCard>
  );
};

export default RegisterPage;
