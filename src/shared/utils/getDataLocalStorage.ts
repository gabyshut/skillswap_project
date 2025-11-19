export const getUserLocalStorage = (): UserProfileInLocalStorage | null => {
  try {
    const data = localStorage.getItem('user')
    return data ? (JSON.parse(data) as UserProfileInLocalStorage) : null
  } catch (error) {
    console.error('Ошибка при чтении user из localStorage:', error)
    return null
  }
}

export const setUserLocalStorage = (user: UserProfileInLocalStorage): void => {
  try {
    localStorage.setItem('user', JSON.stringify(user))
  } catch (error) {
    console.error('Ошибка при записи user в localStorage:', error)
  }
}

export const updateUserInStorage = (
  data: Partial<UserProfileInLocalStorage>
) => {
  localStorage.setItem('user', JSON.stringify(data))
  const user = getUserLocalStorage()
  if (user) {
    setUserLocalStorage(user)
  }
}
