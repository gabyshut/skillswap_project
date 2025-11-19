import { useState, useCallback } from 'react';

// Тип пользователя — можно расширить по мере надобности
export type User = {
  name: string;
  avatar: string;
};

type HeaderAuthState = {
  user: User | null;
  isAuth: boolean;
};

export const useHeaderAuth = () => {
  const [state, setState] = useState<HeaderAuthState>({
    user: null,
    isAuth: false,
  });

  // Метод refresh — пересчитывает состояние
  const refresh = useCallback(() => {
    // TODO: заменить на реальную проверку из модели аутентификации
    const storedUser = localStorage.getItem('user');

    if (storedUser) {
      setState({
        user: JSON.parse(storedUser),
        isAuth: true,
      });
    } else {
      setState({
        user: null,
        isAuth: false,
      });
    }
  }, []);

  // Метод handleLogout — выходит и сбрасывает состояние
  const handleLogout = useCallback(() => {
    // TODO: заменить на функцию logout модели аутентификации
    localStorage.removeItem('user');

    setState({
      user: null,
      isAuth: false,
    });
  }, []);

  return {
    user: state.user,
    isAuth: state.isAuth,
    refresh,
    handleLogout,
    setState, // если нужно напрямую сетать после логина
  };
};
