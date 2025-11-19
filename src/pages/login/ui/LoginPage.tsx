import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { FormInput } from '../../../shared/ui/form-input/form-input';
import {
  validateEmail,
  validatePassword,
} from '../../../shared/utils/validators';
import { ModalFull } from './ModalFull';
import { useAuthContext } from '../../../app/providers/auth/authProvider';
import { routes } from '../../../app/providers/router/routers';
interface Props {
  onClose?: () => void;
}

const LoginPage: React.FC<Props> = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || '/catalog';

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) {
      onClose();
    } else {
      navigate('/catalog');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({
        email: emailError || undefined,
        password: passwordError || undefined,
      });
      return;
    }

    try {
      const res = await login(email, password);
      if (res.id) {
        navigate(from, { replace: true });
      }
    } catch (error) {
      alert('Неверный пароль или логин');
    }

    console.log('✅ Email:', email, 'Password:', password);
  };

  return (
    <ModalFull isOpen={isOpen} onClose={handleClose}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            fill="none"
          >
            <rect width="40" height="40" fill="#ABD27A" rx="20"></rect>
            <path
              fill="#fff"
              d="M20 10s.552 5.15 2.7 7.3C24.85 19.447 30 20 30 20s-5.15.552-7.3 2.7C20.553 24.85 20 30 20 30s-.552-5.15-2.7-7.3C15.15 20.553 10 20 10 20s5.15-.552 7.3-2.7C19.447 15.15 20 10 20 10Z"
            ></path>
          </svg>
          <span>SkillSwap</span>
        </div>
        <button className={styles.closeButton} onClick={handleClose}>
          Закрыть <img src="..\assets\icons\cross.svg" alt="" />
        </button>
      </header>

      <h2 className={styles.title}>Вход</h2>

      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.buttonWrapper}>
            <button className={styles.socialButton}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24.0002 12.2658C24.0002 11.2792 23.9185 10.5592 23.7417 9.8125H12.2451V14.2658H18.9934C18.8574 15.3725 18.1227 17.0392 16.49 18.1591L16.4671 18.3082L20.1021 21.0679L20.354 21.0925C22.6668 18.9991 24.0002 15.9191 24.0002 12.2658Z"
                  fill="#4285F4"
                />
                <path
                  d="M12.245 23.9997C15.551 23.9997 18.3265 22.933 20.3538 21.093L16.4898 18.1596C15.4558 18.8663 14.068 19.3596 12.245 19.3596C9.00688 19.3596 6.25861 17.2664 5.27892 14.373L5.13532 14.385L1.35558 17.2517L1.30615 17.3863C3.31974 21.3063 7.4558 23.9997 12.245 23.9997Z"
                  fill="#34A853"
                />
                <path
                  d="M5.27886 14.3731C5.02036 13.6265 4.87076 12.8264 4.87076 11.9998C4.87076 11.1731 5.02036 10.3731 5.26526 9.62643L5.25841 9.46741L1.43131 6.55469L1.30609 6.61306C0.476196 8.23974 0 10.0664 0 11.9998C0 13.9331 0.476196 15.7597 1.30609 17.3864L5.27886 14.3731Z"
                  fill="#FBBC05"
                />
                <path
                  d="M12.245 4.63997C14.5442 4.63997 16.0952 5.6133 16.9796 6.42669L20.4354 3.12C18.313 1.18667 15.551 0 12.245 0C7.4558 0 3.31974 2.69331 1.30615 6.61328L5.26532 9.62665C6.25861 6.73333 9.00688 4.63997 12.245 4.63997Z"
                  fill="#EB4335"
                />
              </svg>
              Продолжить с Google
            </button>
            <button className={styles.socialButton}>
              <svg
                width="21"
                height="24"
                viewBox="0 0 21 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.94773 5.77578C9.69176 4.3804 10.3516 2.94439 11.1461 1.97664C12.0218 0.908854 13.5246 0.0899883 14.8089 0C15.0258 1.46297 14.4288 2.88836 13.6429 3.8966C12.7998 4.97974 11.3503 5.8197 9.94773 5.77578ZM17.4807 10.832C17.8781 9.72329 18.6654 8.72577 19.8867 8.05273C18.6525 6.5126 16.9197 5.61845 15.2844 5.61845C13.1209 5.61845 12.2061 6.64923 10.7034 6.64923C9.15536 6.64923 7.98095 5.61845 6.10693 5.61845C4.26926 5.61845 2.31315 6.73851 1.07257 8.65142C0.616424 9.3585 0.30743 10.2369 0.138913 11.2153C-0.328688 13.96 0.369802 17.535 2.45339 20.7094C3.46646 22.2497 4.8168 23.9847 6.58087 23.9998C8.15234 24.0152 8.59814 22.9951 10.7255 22.9846C12.856 22.9725 13.2598 24.0104 14.8291 23.9954C16.5937 23.9805 18.0184 22.0604 19.0315 20.5203C19.7528 19.4151 20.0256 18.8568 20.5865 17.6073C17.7344 16.5317 16.5614 13.3889 17.4807 10.832Z"
                  fill="#253017"
                />
              </svg>
              Продолжить с Apple
            </button>
          </div>

          <div className={styles.divider}>или</div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <FormInput
                label="Email"
                name="email"
                type="email"
                placeholder="Введите email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <p className={styles.errorText}>{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className={styles.formGroup}>
              <FormInput
                label="Пароль"
                name="password"
                type="password"
                placeholder="Введите ваш пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <p className={styles.errorText}>{errors.password}</p>
              )}
            </div>

            <button type="submit" className={styles.loginButton}>
              Войти
            </button>
          </form>

          <span
            onClick={() => navigate(routes.auth.register)}
            className={styles.registerLink}
            style={{ cursor: 'pointer' }}
          >
            Зарегистрироваться
          </span>
        </div>

        <div className={styles.right}>
          <img
            className={styles.right__image}
            src="..\assets\registration\registration1.svg"
            alt="registration1"
          />
          <h3 className={styles.right_title}>С возвращением в SkillSwap!</h3>
          <p className={styles.right_subtitle}>
            Обменивайтесь знаниями и навыками с другими людьми
          </p>
        </div>
      </div>
    </ModalFull>
  );
};

export default LoginPage;
