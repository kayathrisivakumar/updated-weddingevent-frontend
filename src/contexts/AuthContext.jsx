import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

// Define roles
export const ROLES = {
  PLANNER: "planner",
  ADMIN: "admin",
  VENDOR: "vendor",
};

// Create context
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  const [allUsers, setAllUsers] = useState([]);
  const [allEvents, setAllEvents] = useState([]);

  // Persist user in localStorage
  useEffect(() => {
    if (user) localStorage.setItem("auth", JSON.stringify(user));
    else localStorage.removeItem("auth");
  }, [user]);

  // Login function
  const login = (userData) => {
    const normalized = {
      id: userData._id || userData.id,
      name: userData.name,
      email: userData.email,
      role: (userData.role || "").toLowerCase(),
      token: userData.token,
    };
    setUser(normalized);
  };

  // Logout
  const logout = () => setUser(null);

  // Axios instance with auth token
  const authAxios = useMemo(() => {
    const instance = axios.create();
    instance.interceptors.request.use((config) => {
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
      return config;
    });
    return instance;
  }, [user]);

  // Fetch all users (protected)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        if (!user?.token) return;
        const res = await authAxios.get("https://wedding-event-backend-2.onrender.com/api/users");
        setAllUsers(res.data);
      } catch (err) {
        console.error("Failed to load users:", err);
      }
    };
    fetchUsers();
  }, [user, authAxios]);

  // Fetch all events (protected)
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        if (!user?.token) return;
        const res = await authAxios.get("https://wedding-event-backend-2.onrender.com/api/events");
        setAllEvents(res.data);
      } catch (err) {
        console.error("Failed to load events:", err);
      }
    };
    fetchEvents();
  }, [user, authAxios]);

  // Helper functions
  const isAuthenticated = !!user;
  const hasRole = (...allowed) => !!user && allowed.map((r) => r.toLowerCase()).includes(user.role);

  const value = useMemo(
    () => ({
      user,
      setUser,
      isAuthenticated,
      login,
      logout,
      hasRole,
      ROLES,
      allUsers,
      setAllUsers,
      allEvents,
      setAllEvents,
      authAxios, // export axios instance for other protected calls
    }),
    [user, allUsers, allEvents, authAxios]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
