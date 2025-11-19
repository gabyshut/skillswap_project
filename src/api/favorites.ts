// Репозиторий для работы с избранным в localStorage
// Новая структура: { [currentUserId: string]: number[] }

const FAVORITES_STORAGE_KEY = "user_favorites";

// Новая структура данных
export type FavoritesData = Record<string, number[]>;

// Импортируем mock данные
import { mockFavorites } from "./mock_favorites";

/**
 * Получить избранное текущего пользователя
 */
export const getFavoritesApi = async (
  currentUserId: string,
): Promise<number[]> => {
  try {
    const favorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const favoritesData: FavoritesData = favorites ? JSON.parse(favorites) : {};

    const userFavorites =
      favoritesData[currentUserId] || mockFavorites[currentUserId];

    // Гарантируем что возвращаем массив
    return Array.isArray(userFavorites) ? userFavorites : [];
  } catch (error) {
    console.error("Ошибка получения избранного:", error);
    return [];
  }
};

/**
 * Добавить пользователя в избранное
 */
export const addToFavoritesApi = async (
  currentUserId: string,
  likedUserId: number,
): Promise<boolean> => {
  try {
    const favorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const favoritesData: FavoritesData = favorites ? JSON.parse(favorites) : {};

    const userFavorites = favoritesData[currentUserId] || [];

    // Проверяем, не добавлен ли уже
    if (userFavorites.includes(likedUserId)) {
      return false;
    }

    // Добавляем в избранное
    favoritesData[currentUserId] = [...userFavorites, likedUserId];
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritesData));

    return true;
  } catch (error) {
    console.error("Ошибка добавления в избранное:", error);
    return false;
  }
};

/**
 * Удалить пользователя из избранного
 */
export const removeFromFavoritesApi = async (
  currentUserId: string,
  likedUserId: number,
): Promise<boolean> => {
  try {
    const favorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const favoritesData: FavoritesData = favorites ? JSON.parse(favorites) : {};

    const userFavorites = favoritesData[currentUserId] || [];
    favoritesData[currentUserId] = userFavorites.filter(
      (id) => id !== likedUserId,
    );

    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoritesData));
    return true;
  } catch (error) {
    console.error("Ошибка удаления из избранного:", error);
    return false;
  }
};

/**
 * Проверить, есть ли пользователь в избранном
 */
export const isUserInFavoritesApi = async (
  currentUserId: string,
  likedUserId: number,
): Promise<boolean> => {
  try {
    const favorites = await getFavoritesApi(currentUserId);
    return favorites.includes(likedUserId);
  } catch (error) {
    console.error("Ошибка проверки избранного:", error);
    return false;
  }
};

/**
 * Получить ID всех лайкнутых пользователей
 */
export const getFavoriteUserIdsApi = async (
  currentUserId: string,
): Promise<number[]> => {
  try {
    return await getFavoritesApi(currentUserId);
  } catch (error) {
    console.error("Ошибка получения ID избранных:", error);
    return [];
  }
};

/**
 * Переключить состояние избранного (добавить/удалить)
 */
export const toggleFavoriteApi = async (
  currentUserId: string,
  likedUserId: number,
): Promise<boolean> => {
  try {
    const isFavorite = await isUserInFavoritesApi(currentUserId, likedUserId);

    if (isFavorite) {
      return await removeFromFavoritesApi(currentUserId, likedUserId);
    } else {
      return await addToFavoritesApi(currentUserId, likedUserId);
    }
  } catch (error) {
    console.error("Ошибка переключения избранного:", error);
    return false;
  }
};
