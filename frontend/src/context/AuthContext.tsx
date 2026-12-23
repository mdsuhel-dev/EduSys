import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AuthUserResponse } from "@saas/shared";
import { authApi } from "../api/auth.api";

interface AuthContextValue {
  user: AuthUserResponse | null;
  isLoading: boolean;
  setUser: (user: AuthUserResponse | null) => void;
  logout: () => Promise<void>;
}

const STORAGE_KEY = "edusys_user";
const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<AuthUserResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const setUser = (newUser: AuthUserResponse | null) => {
    setUserState(newUser);
    if (newUser) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    } else {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        const response = await authApi.getMe();
        if (!isMounted) return;

        if (response.success && response.data) {
          setUser(response.data);
        } else {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
