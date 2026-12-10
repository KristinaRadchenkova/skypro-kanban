import {
  PopUserSet,
  PopUserName,
  PopUserMail,
  PopUserTheme,
  PopUserButton,
  ThemeSwitch,
  ThemeToggleLabel,
} from "./PopUser.styled";
import { useAuth } from "../../contexts/AuthContext";
import { useThemeMode } from "../../contexts/ThemeContext";

const PopUser = ({ isOpen, onExitClick }) => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();

  const handleExitClick = (e) => {
    e.preventDefault();
    onExitClick();
  };

  const userName = user?.name || "Пользователь";
  const userLogin = user?.login || "user";

  return (
    <PopUserSet $isOpen={isOpen} id="user-set-target">
      <PopUserName title={userName}>{userName}</PopUserName>
      <PopUserMail title={userLogin}>{userLogin}</PopUserMail>
      <PopUserTheme>
        <ThemeToggleLabel htmlFor="theme-switch">
          {isDark ? "Тёмная тема" : "Светлая тема"}
        </ThemeToggleLabel>
        <ThemeSwitch
          id="theme-switch"
          checked={isDark}
          onChange={toggleTheme}
          aria-label="Переключить тему оформления"
        />
      </PopUserTheme>
      <PopUserButton type="button" onClick={handleExitClick}>
        Выйти
      </PopUserButton>
    </PopUserSet>
  );
};

export default PopUser;
