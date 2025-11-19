import styles from "./likeButton.module.css";
import { useFavorites } from "../../../features/model/useFavorites";

interface LikeButtonProps {
  userId: number;
  className?: string;
}

export const LikeButton = ({ userId, className }: LikeButtonProps) => {
  const { toggleFavorite, isFavorite, operationLoading } = useFavorites();

  const handleLikeClick = async () => {
    await toggleFavorite(userId);
  };

  return (
    <button
      className={`${styles["card__like-button"]} ${
        isFavorite(userId) ? styles["card__like-button_is-active"] : ""
      } ${className || ""}`}
      onClick={handleLikeClick}
      disabled={operationLoading}
      type="button"
      aria-label={
        isFavorite(userId) ? "Удалить из избранного" : "Добавить в избранное"
      }
    ></button>
  );
};
