import { type FC, useEffect, useMemo, useRef, useState } from "react";
import { useFavorites } from "../../../features/model/useFavorites.ts";
import { CategoryList } from "../../../widgets/category-list/CategoryList.tsx";
import styles from "./FavoritesPageInfo.module.css";

export const FavoritesPageInfo: FC = () => {
  const { favoriteIds, loading } = useFavorites();
  const [visibleCount, setVisibleCount] = useState(6);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);

  // Загружаем пользователей из JSON
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setUsersLoading(true);
        const response = await fetch("/db/users.json");
        const data = await response.json();
        setAllUsers(data.users || []);
      } catch (error) {
        console.error("Ошибка загрузки пользователей:", error);
        setAllUsers([]);
      } finally {
        setUsersLoading(false);
      }
    };

    loadUsers();
  }, []);

  // Фильтруем избранных пользователей
  const favoriteUsers = useMemo(() => {
    return allUsers.filter((user) => favoriteIds.includes(user.id));
  }, [allUsers, favoriteIds]);

  const visibleUsers = favoriteUsers.slice(0, visibleCount);

  // Бесконечная прокрутка
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && visibleCount < favoriteUsers.length) {
          setVisibleCount((prev) => prev + 6);
        }
      },
      { threshold: 1.0 },
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [visibleCount, favoriteUsers.length]);

  // Общая загрузка (избранное + пользователи)
  const overallLoading = loading || usersLoading;

  if (overallLoading) {
    return (
      <div className={styles.container}>
        <div style={{ padding: "40px", textAlign: "center" }}>
          Загрузка избранного...
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {favoriteUsers.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🤍</div>
          <h3 className={styles.emptyTitle}>Здесь пока пусто</h3>
          <p className={styles.emptyText}>
            Лайкайте пользователей, чтобы они появились в этом списке
          </p>
        </div>
      ) : (
        <div className={styles.list}>
          <CategoryList
            items={visibleUsers}
            name={`Избранное: ${favoriteUsers.length} пользователей`}
          />

          {/* "триггер" для IntersectionObserver */}
          {visibleCount < favoriteUsers.length && (
            <div ref={loaderRef} style={{ height: "50px" }} />
          )}
        </div>
      )}
    </div>
  );
};
