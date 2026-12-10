import { useEffect, useState } from "react";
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
  validatePassword,
} from "../utils/validation";

const LoginPage = () => {
  const [form, setForm] = useState({ login: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { isAuth, login: authLogin } = useAuth();

  useEffect(() => {
    if (isAuth) {
      navigate("/", { replace: true });
    }
  }, [isAuth, navigate]);

  const validate = () => {
    const errors = {
      login: validateLogin(form.login),
      password: validatePassword(form.password),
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
      await authLogin(normalize(form.login), form.password);
      notifySuccess("Вы вошли в систему");
      navigate("/", { replace: true });
    } catch (err) {
      const message =
        err.message || "Ошибка при входе. Проверьте логин и пароль.";
      setFormError(message);
      notifyError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard
      title="Вход в систему"
      error={formError}
      footer={
        <p>
          Нет аккаунта?{" "}
          <AuthSwitchLink to="/register">Зарегистрироваться</AuthSwitchLink>
        </p>
      }
    >
      <AuthFormTag onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="login"
          label="Логин"
          type="text"
          placeholder="Введите логин"
          value={form.login}
          onChange={handleChange("login")}
          error={fieldErrors.login}
          disabled={isLoading}
          autoComplete="username"
        />
        <AuthInput
          id="password"
          label="Пароль"
          type="password"
          placeholder="Введите пароль"
          value={form.password}
          onChange={handleChange("password")}
          error={fieldErrors.password}
          disabled={isLoading}
          autoComplete="current-password"
        />
        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              Вход
              <ButtonLoader withText />
            </>
          ) : (
            "Войти"
          )}
        </SubmitButton>
      </AuthFormTag>
    </AuthCard>
  );
};

export default LoginPage;
