import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContent = createContext();

export const AppContextProvider = ({ children }) => {
  const [backendUrl] = useState("http://localhost:4000");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // khi reload app → gọi API lấy user từ cookie
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/auth/user`, {
          withCredentials: true
        });
        if (data.success) setUser(data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false); // 👈 khi API xong thì tắt loading
      }
    };
    fetchUser();
  }, [backendUrl]);

  const saveLoginData = (user) => {
    setUser(user);
  };

  const logout = async () => {
    try {
      await axios.post(`${backendUrl}/auth/logout`, {}, { withCredentials: true });
      setUser(null);
    } catch (err) {
      console.error("Logout API error:", err);
    }
  };

  return (
    <AppContent.Provider value={{ backendUrl, user, loading, saveLoginData, logout }}>
      {children}
    </AppContent.Provider>
  );
};
