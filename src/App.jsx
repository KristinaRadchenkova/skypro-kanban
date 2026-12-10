import { ThemeProvider } from "styled-components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { GlobalStyles } from "./GlobalStyles";
import AppRoutes from "./components/AppRoutes";
import Loader from "./components/Loader/Loader";
import { useAuth } from "./contexts/AuthContext";
import { useThemeMode } from "./contexts/ThemeContext";

function App() {
  const { isLoading } = useAuth();
  const { theme, mode } = useThemeMode();

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      {isLoading ? (
        <Loader size="large" text="Загрузка приложения..." />
      ) : (
        <AppRoutes />
      )}
      <ToastContainer
        position="top-right"
        theme={mode}
        autoClose={3500}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
    </ThemeProvider>
  );
}

export default App;
