export const validateRequired = (value: string): string | null => {
  return value.trim() === '' ? 'Поле обязательно для заполнения' : null
}

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) return null
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email) ? null : 'Неверный формат email'
}

export const validatePassword = (password: string): string | null => {
  if (!password) return null
  return password.length >= 8
    ? null
    : 'Пароль должен содержать не менее 8 знаков'
}

export const validateEmailUnique = (email: string, existingEmails: string[]): string | null => {
  if (!email.trim()) return null
  return existingEmails.includes(email) ? 'Email уже используется' : null
}
