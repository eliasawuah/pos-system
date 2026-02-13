import { createContext, useState } from "react";
import { apiRequest } from "../api/api";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  // ✅ LOGIN
  const login = async (username, password) => {
    try {
      const data = await apiRequest("/auth/login/", "POST", {
        username,
        password,
      });

      localStorage.setItem("authToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);
      localStorage.setItem("currentUser", JSON.stringify(data.user));

      setUser(data.user);

      toast.success("Login successful ✅");
    } catch (error) {
      toast.error("Invalid username or password");
      throw error;
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("currentUser");

    setUser(null);

    toast.info("Logged out");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
