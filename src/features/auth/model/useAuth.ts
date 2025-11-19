import { useState, useCallback, useEffect } from 'react';
import { mockAuth, type UserRegistrationRequest } from '../../../api/mockAuth';
import { userModel } from '../register-wizard/userModel';

/** @deprecated Use `useAuthContext()` instead. @internal */
export const useAuth = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Called on app start
  async function refreshUser() {
    setLoading(true);
    try {
      const currentUser = userModel.getCurrent();

      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  const handleLogin = useCallback(
    async (email: string, password: string): Promise<User> => {
      setLoading(true);
      setError(null);
      try {
        const res = await mockAuth.login(email, password);
        setUser(res);
        userModel.setCurrent(res);
        return Promise.resolve(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка авторизации');
        return Promise.reject(err);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const handleRegister = useCallback(async (user: UserRegistrationRequest) => {
    setLoading(true);
    setError(null);
    try {
      const res = await mockAuth.register(user);
      setUser(res);
      userModel.setCurrent(res);
      userModel.add(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = () => {
    mockAuth.logout();
    userModel.clearCurrent();
    setUser(null);
  };

  useEffect(() => {
    refreshUser();
  }, []);

  return {
    loading,
    error,
    user,
    handleLogin,
    handleRegister,
    logout,
  };
};
