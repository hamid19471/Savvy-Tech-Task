import { createContext, useContext, useEffect, useState } from "react";
import type { UserType } from "../types/user.type";
import { AdminUserDummy } from "../dummy-data/admin-user.dummy";

type AuthContextType = {
  user: UserType | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
};

const authContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (username: string, password: string) => {
    const userData = { username, password };
    if (
      username === AdminUserDummy.username &&
      password === AdminUserDummy.password
    ) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <authContext.Provider value={{ user, login, logout }}>
      {!loading ? children : null}
    </authContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(authContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
