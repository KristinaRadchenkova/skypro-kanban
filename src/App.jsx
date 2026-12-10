import { ThemeProvider } from "styled-components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { GlobalStyles } from "./GlobalStyles";
import AppRoutes from "./components/AppRoutes";
import { useThemeMode } from "./contexts/useThemeMode";

function App() {
  const { theme, mode } = useThemeMode();

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppRoutes />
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
