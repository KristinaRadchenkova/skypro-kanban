export const MIN_TITLE_LENGTH = 3;
export const MIN_DESCRIPTION_LENGTH = 3;
export const MIN_LOGIN_LENGTH = 3;
export const MIN_PASSWORD_LENGTH = 4;

export const normalize = (value) => String(value ?? "").trim();

export const validateTitle = (value) => {
  const title = normalize(value);

  if (!title) return "Введите название задачи";
  if (title.length < MIN_TITLE_LENGTH) {
    return `Название задачи должно содержать минимум ${MIN_TITLE_LENGTH} символа`;
  }

  return "";
};

export const validateDescription = (value) => {
  const description = normalize(value);

  if (!description) return "Введите описание задачи";
  if (description.length < MIN_DESCRIPTION_LENGTH) {
    return `Описание должно содержать минимум ${MIN_DESCRIPTION_LENGTH} символа`;
  }

  return "";
};

export const validateLogin = (value) => {
  const login = normalize(value);

  if (!login) return "Введите логин";
  if (login.length < MIN_LOGIN_LENGTH) {
    return `Логин должен содержать минимум ${MIN_LOGIN_LENGTH} символа`;
  }

  return "";
};

export const validatePassword = (value) => {
  const password = String(value ?? "");

  if (!password.trim()) return "Введите пароль";
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Пароль должен содержать минимум ${MIN_PASSWORD_LENGTH} символа`;
  }
  if (/\s/.test(password)) return "Пароль не должен содержать пробелы";

  return "";
};

export const validateName = (value) => {
  const name = normalize(value);

  if (!name) return "Введите имя";

  return "";
};
