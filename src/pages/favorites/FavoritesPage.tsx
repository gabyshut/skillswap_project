import { FavoritesPageInfo } from "./FavoritesPageInfo/FavoritesPageInfo.tsx";
import style from "./FavoritesPage.module.css";

export const FavoritesPage = () => {
  return (
    <div className={style.favorites_page}>
      <FavoritesPageInfo />
    </div>
  );
};
