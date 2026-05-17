// context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

// Predefined users
const PREDEFINED_USERS = [
  {
    id: 1,
    email: "ikay@example.com",
    password: "pass1234",
    role: "admin",
    username: "ikay",
  },
  {
    id: 2,
    email: "user@example.com",
    password: "pass1234",
    role: "customer",
    username: "user",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedToken) {
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    try {
      // Check against predefined users
      const foundUser = PREDEFINED_USERS.find(
        (u) => u.email === email && u.password === password && u.role === role,
      );

      if (!foundUser) {
        throw new Error("Invalid email, password, or role");
      }

      // Also check registered users from localStorage
      const registeredUsers = JSON.parse(localStorage.getItem("users") || "[]");
      const registeredUser = registeredUsers.find(
        (u) => u.email === email && u.password === password && u.role === role,
      );

      const userData = registeredUser || foundUser;

      // Store user data (don't store password)
      const userToStore = {
        id: userData.id,
        email: userData.email,
        role: userData.role,
        username: userData.username || userData.email.split("@")[0],
      };

      // Generate a mock token
      const mockToken = `mock-jwt-token-${Date.now()}-${userToStore.id}`;

      localStorage.setItem("user", JSON.stringify(userToStore));
      localStorage.setItem("token", mockToken);
      setUser(userToStore);
      setToken(mockToken);

      return { success: true, user: userToStore, token: mockToken };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    try {
      const defaultExists = PREDEFINED_USERS.some(
        (u) => u.email === userData.email,
      );

      if (defaultExists) {
        throw new Error("Email already exists");
      }

      const users = JSON.parse(localStorage.getItem("users") || "[]");

      const userExists = users.some((u) => u.email === userData.email);

      if (userExists) {
        throw new Error("Email already exists");
      }

      const newUser = {
        id: Date.now(),
        email: userData.email,
        password: userData.password,
        role: userData.role,
        username: userData.email.split("@")[0],
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      const loginResult = await login(
        userData.email,
        userData.password,
        userData.role,
      );

      return { success: true, user: loginResult.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  const isAuthenticated = () => {
    return user !== null && token !== null;
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, signup, logout, isAuthenticated, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
