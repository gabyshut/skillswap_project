import React, {
  type FC,
  memo,
  type ReactElement,
  type ReactNode,
  useState,
} from 'react'

import style from './form-input.module.css'
import EyeIcon from '../../../public/assets/icons/eye.svg?react'
import EyeSlashIcon from '../../../public/assets/icons/eye-slash.svg?react'

interface FormInputProps {
  label?: string
  placeholder?: string
  name?: string
  value?: string | number
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  helperText?: string
  error?: boolean
  type?: 'text' | 'number' | 'password' | 'email' | 'textarea'
  children?: ReactElement | ReactNode[]
  icon?: ReactNode
   hasError?: boolean;
}

export const FormInput: FC<FormInputProps> = memo(
  ({
    label = '',
    placeholder = '',
    name = '',
    value,
    onChange,
    onBlur,
    helperText = '',
    error = false,
    type = 'text',
    children,
    icon,
    hasError = false,
  }) => {
    const [showPassword, setShowPassword] = useState(false)
    const inputId = name?.trim() || ''
    const isPasswordType = type === 'password'
    const isTextareaType = type === 'textarea'
    const inputType = isPasswordType && showPassword ? 'text' : type
    const hasErrorState = error || hasError

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      if (onChange) onChange(e)
    }

    const handleBlur = (
      e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      if (onBlur) onBlur(e)
    }

    return (
      <div className={style.wrapper}>
        <div className={style.inputContainer}>
          {label && (
            <label htmlFor={inputId} className={style.label}>
              {label}
            </label>
          )}
          {isTextareaType ? (
            <textarea
              id={inputId}
              className={`${style.input} ${style.textarea} ${hasErrorState  ? style.error : ''}`}
              placeholder={placeholder}
              value={value}
              onChange={handleChange}
              onBlur={handleBlur}
              name={name}
              aria-describedby={
                helperText && hasErrorState  ? `${name}--error` : undefined
              }
              aria-invalid={hasErrorState }
            />
          ) : (
            <input
              id={inputId}
              className={`${style.input} ${hasErrorState  ? style.error : ''}`}
              type={inputType as string}
              placeholder={placeholder}
              value={value}
              onChange={handleChange}
              onBlur={handleBlur}
              name={name}
              aria-describedby={
                helperText && hasErrorState  ? `${name}--error` : undefined
              }
              aria-invalid={hasErrorState }
            />
          )}
          {isPasswordType ? (
            <button
              type="button"
              className={style.toggleIcon}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeSlashIcon className={style.icon} />
              ) : (
                <EyeIcon className={style.icon} />
              )}
            </button>
          ) : (
            icon && <div className={style.toggleIcon}> {icon}</div>
          )}
        </div>
        {helperText && (
          <span
            className={`${style.helperText} ${hasErrorState  ? style.errorText : ''}`}
            id={helperText && hasErrorState  ? `${name}--error` : undefined}
          >
            {helperText}
          </span>
        )}
        {children && <div className={style.children}>{children}</div>}
      </div>
    )
  }
)
