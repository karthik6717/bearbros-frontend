import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as authService from '../services/authService';

interface AuthContextType {
  user: any;
  isAuthenticated: boolean;
  loading: boolean;
  login: (phoneNumber: string, password: string) => Promise<any>;
  register: (name: string, phoneNumber: string, password: string) => Promise<any>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Optionally, fetch user info from backend or decode JWT
    const token = authService.getToken();
    if (token) {
      // For demo, just set dummy user; in real app, decode JWT or fetch user info
      setUser({ phoneNumber: 'user', role: 'USER' });
    }
    setLoading(false);
  }, []);

  const login = async (phoneNumber: string, password: string) => {
    const res = await authService.login(phoneNumber, password);
    if (res.success) {
      setUser({ phoneNumber, role: res.data.role });
    }
    return res;
  };

  const register = async (name: string, phoneNumber: string, password: string) => {
    const res = await authService.register(name, phoneNumber, password);
    if (res.success) {
      setUser({ phoneNumber, role: res.data.role });
    }
    return res;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}; 