import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { adminService } from '../services/adminService';

const AuthContext = createContext({
  admin: null,
  loading: true,
  isAuthenticated: false,
  login: async () => {},
  logout: async () => {},
  checkSession: async () => {},
});

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const res = await adminService.me();
      setAdmin(res?.success && res?.admin?.role === 'ADMIN' ? res.admin : null);
    } catch {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = useCallback(async (credentials) => {
    const res = await adminService.login(credentials);
    if (!res || res.success !== true || !res.admin || res.admin.role !== 'ADMIN') {
      throw new Error(
        res?.message ||
          'Unable to verify administrator login. Please check your credentials and VITE_API_URL configuration.'
      );
    }
    setAdmin(res.admin);
    return res.admin;
  }, []);

  const logout = useCallback(async () => {
    try {
      await adminService.logout();
    } finally {
      setAdmin(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      admin,
      loading,
      isAuthenticated: Boolean(admin && admin.role === 'ADMIN'),
      login,
      logout,
      checkSession,
    }),
    [admin, loading, login, logout, checkSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
