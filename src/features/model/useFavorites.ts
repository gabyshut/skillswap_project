import { useState, useEffect, useCallback } from "react";
import { getFavoritesApi, toggleFavoriteApi } from "../../api/favorites.ts";

/**
 * Хук для работы с избранным в компонентах
 */
export const useFavorites = () => {
  const currentUserId = "1";

  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [operationLoading, setOperationLoading] = useState<boolean>(false);

  const loadFavorites = useCallback(async () => {
    try {
      setLoading(true);
      const ids = await getFavoritesApi(currentUserId);
      setFavoriteIds(Array.isArray(ids) ? ids : []);
    } catch (error) {
      console.error("Ошибка загрузки избранного:", error);
      setFavoriteIds([]);
    } finally {
      setLoading(false);
    }
  }, [currentUserId]);

  const toggleFavorite = useCallback(
    async (likedUserId: number): Promise<boolean> => {
      try {
        setOperationLoading(true);
        const success = await toggleFavoriteApi(currentUserId, likedUserId);

        if (success) {
          setFavoriteIds((prev) => {
            const isCurrentlyFavorite = prev.includes(likedUserId);
            if (isCurrentlyFavorite) {
              return prev.filter((id) => id !== likedUserId);
            } else {
              return [...prev, likedUserId];
            }
          });
        }

        return success;
      } catch (error) {
        console.error("Ошибка переключения избранного:", error);
        await loadFavorites();
        return false;
      } finally {
        setOperationLoading(false);
      }
    },
    [currentUserId, loadFavorites],
  );

  const isFavorite = useCallback(
    (likedUserId: number): boolean => {
      // Безопасная проверка на массив
      return Array.isArray(favoriteIds) && favoriteIds.includes(likedUserId);
    },
    [favoriteIds],
  );

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return {
    favoriteIds,
    loading,
    operationLoading,
    toggleFavorite,
    isFavorite,
    refreshFavorites: loadFavorites,
  };
};
