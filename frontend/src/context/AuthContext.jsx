
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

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
  try {
    console.log("========== LOGIN STARTED ==========");
    console.log("API Base URL:", api.defaults.baseURL);
    console.log("Endpoint:", "/user/login");

    const response = await api.post("/user/login", formData);

    console.log("Login successful!");
    console.log("Status:", response.status);
    console.log("Response:", response.data);

    saveAuthData(response.data);

    console.log("User saved:", response.data.user);
    console.log("Authentication data saved successfully");

    return response.data;

  } catch (error) {
    console.error("========== LOGIN FAILED ==========");

    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Backend response:", error.response.data);
    } else if (error.request) {
      console.error("Request sent but no response received");
      console.error("Error:", error.message);
    } else {
      console.error("Request setup error:", error.message);
    }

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
