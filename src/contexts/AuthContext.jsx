import { useCallback, useState } from "react";
import { authAPI } from "../services/api";
import { AuthContext } from "./useAuth";

const loadStoredSession = () => {
  const token = localStorage.getItem("token");
  const rawUser = localStorage.getItem("user");

  if (!token || !rawUser) {
    return { user: null, isAuth: false };
  }

  try {
    return { user: JSON.parse(rawUser), isAuth: true };
  } catch {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return { user: null, isAuth: false };
  }
};

const toStoredUser = (user) => ({
  id: user.id,
  name: user.name,
  login: user.login,
});

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(loadStoredSession);

  const login = useCallback(async (loginValue, password) => {
    const data = await authAPI.login(loginValue, password);

    if (data.user) {
      setSession({ user: toStoredUser(data.user), isAuth: true });
    }

    return data;
  }, []);

  const register = useCallback(async (loginValue, name, password) => {
    const data = await authAPI.register(loginValue, name, password);

    if (data.user) {
      setSession({ user: toStoredUser(data.user), isAuth: true });
    }

    return data;
  }, []);

  const logout = useCallback(() => {
    authAPI.logout();
    setSession({ user: null, isAuth: false });
  }, []);

  const value = {
    user: session.user,
    isAuth: session.isAuth,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
