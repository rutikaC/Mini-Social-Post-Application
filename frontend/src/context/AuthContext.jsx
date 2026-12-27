
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore login data
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("accessToken");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setAccessToken(savedToken);

      api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
    }

    setLoading(false);
  }, []);

  // Save authentication data
  const saveAuthData = (data) => {
    setUser(data.user);
    setAccessToken(data.accessToken);

    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("accessToken", data.accessToken);

    api.defaults.headers.common.Authorization = `Bearer ${data.accessToken}`;
  };

  // Register
  const register = async (formData) => {
    const response = await api.post("/user/register", formData);
    console.log(response);
    saveAuthData(response.data);

    return response.data;
  };

// Login
const login = async (formData) => {
  console.log("1. Login request started");
  console.log("2. API URL:", api.defaults.baseURL);

  try {
    console.log("3. Sending POST request...");

    const response = await api.post("/user/login", formData);

    console.log("4. Response received:", response.status);
    console.log("5. Response data:", response.data);

    saveAuthData(response.data);

    console.log("6. Auth data saved");

    return response.data;

  } catch (error) {
    console.error("LOGIN ERROR:", error.message);

    console.error("Status:", error.response?.status);
    console.error("Backend response:", error.response?.data);

    throw error;
  }
};

  // Logout
  const logout = () => {
    setUser(null);
    setAccessToken(null);

    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");

    delete api.defaults.headers.common.Authorization;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
