import type { ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
  text: string
  onClick?: () => void
  color?: 'primary' | 'secondary' | 'tertiary'
  disabled?: boolean
  className?: string
  endIcon?: ReactNode
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({
  text,
  onClick,
  color = 'primary',
  disabled,
  className = '',
  endIcon,
  type = 'button'
}: ButtonProps) {
  const colorClass = `button--${color}`

  return (
    <button
      disabled={disabled}
      className={`button ${colorClass} ${className}`}
      onClick={onClick}
      type={type}
    >
      {text}
      {endIcon && (
        <div
          style={{
            paddingLeft: '8px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {endIcon}
        </div>
      )}
    </button>
  )
}
