import { toast } from "react-toastify";

const baseOptions = {
  position: "top-right",
  autoClose: 3500,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

export const notifySuccess = (message) => toast.success(message, baseOptions);

export const notifyError = (message) =>
  toast.error(message || "Что-то пошло не так", {
    ...baseOptions,
    autoClose: 6000,
  });

export const notifyInfo = (message) => toast.info(message, baseOptions);

export const notifyWarning = (message) => toast.warning(message, baseOptions);
