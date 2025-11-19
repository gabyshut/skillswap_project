import type { InputHTMLAttributes } from 'react';
import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

export const Input = ({ label, error, className, ...props }: InputProps) => {
  const hasError = !!error;

  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <input
        className={`input-field ${hasError ? 'input-error' : ''} with-icon`}
        {...props}
      />
      {hasError && <span className="input-error-message">{error}</span>}
    </div>
  );
};