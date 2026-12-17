import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/auth.service.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('casebook-user')); } catch { return null; } });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('casebook-token')));
  useEffect(() => {
    if (!localStorage.getItem('casebook-token')) return;
    authService.me().then((current) => { setUser(current); localStorage.setItem('casebook-user', JSON.stringify(current)); }).catch(() => { localStorage.removeItem('casebook-token'); localStorage.removeItem('casebook-user'); }).finally(() => setLoading(false));
  }, []);
  const authenticate = async (method, values) => {
    const data = await authService[method](values);
    localStorage.setItem('casebook-token', data.token);
    localStorage.setItem('casebook-user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };
  const logout = () => { localStorage.removeItem('casebook-token'); localStorage.removeItem('casebook-user'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login: (values) => authenticate('login', values), register: (values) => authenticate('register', values), logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
