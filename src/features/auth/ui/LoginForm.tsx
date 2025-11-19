// src/features/auth/ui/LoginForm.tsx
import React, { useState } from 'react';
import {
  validateEmail,
  validatePassword,
} from '../../../shared/utils/validators';
import { useNavigate, useLocation } from 'react-router-dom';
import './LoginForm.css';
import { useAuthContext } from '../../../app/providers/auth/authProvider';

const LoginForm = () => {
  const { loading, error, login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState<{ email?: string | null; password?: string | null }>(
    {});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError || passwordError) {
      setFormErrors({ email: emailError, password: passwordError });
      return;
    }
    setFormErrors({});
    await login(email, password);
    if (!error) {
      const from = location.state?.from?.pathname || "/";
      navigate(from); // Редирект на предыдущий URL или корень
    }
  };

  const handleRegisterClick = () => {
    navigate("/register"); // Переход на страницу регистрации
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          placeholder="Введите email"
          className={formErrors.email ? "error-input" : ""}
        />
        {formErrors.email && <span className="error">{formErrors.email}</span>}
      </div>
      <div className="form-group">
        <label>Пароль</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          className={formErrors.email ? "error-input" : ""}
          placeholder="Введите ваш пароль"
        />
        {formErrors.password && <span className="error">{formErrors.password}</span>}
      </div>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Вход..." : "Войти"}
      </button>
      <a href="#" onClick={handleRegisterClick} className="register-link">
        Зарегистрироваться
      </a>
    </form>
  );
};

export default LoginForm;
