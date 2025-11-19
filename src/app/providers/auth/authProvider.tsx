import { type ReactNode, createContext, useContext } from 'react';
import { useAuth } from '../../../features/auth/model/useAuth';

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, loading, logout, handleLogin, error } = useAuth();

  return (
    <AuthContext.Provider
      value={{ user, loading, login: handleLogin, logout, error }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
