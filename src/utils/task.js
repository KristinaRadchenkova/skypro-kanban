export const TOPIC_THEMES = {
  "Web Design": "orange",
  Research: "green",
  Copywriting: "purple",
};

export const TOPICS = Object.keys(TOPIC_THEMES);

export const STATUSES = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

export const getTopicTheme = (topic) => TOPIC_THEMES[topic] || "purple";

export const formatDate = (value, fallback = "Нет даты") => {
  if (!value) return fallback;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return fallback;

  return date.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });
};

export const isSameDay = (first, second) => {
  const firstDate = new Date(first);
  const secondDate = new Date(second);

  if (Number.isNaN(firstDate.getTime()) || Number.isNaN(secondDate.getTime())) {
    return false;
  }

  return firstDate.setHours(0, 0, 0, 0) === secondDate.setHours(0, 0, 0, 0);
};

export const getDateFromTask = (task) => {
  if (!task?.date) return new Date();

  const date = new Date(task.date);

  return Number.isNaN(date.getTime()) ? new Date() : date;
};
