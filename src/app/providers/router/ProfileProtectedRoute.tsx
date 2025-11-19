import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthContext } from '../auth/authProvider.tsx';
import { ProfileMenu } from '../../../widgets/profile_menu/profile_menu.tsx';
import { routes } from './routers';
import styles from './ProfileProtectedRoute.module.css';

export function ProfileProtectedRoute() {
  const { user, loading } = useAuthContext();
  const location = useLocation();

  if (loading) return <div>Loading...</div>;
  if (!user)
    return (
      <Navigate
        to={routes.auth.login}
        state={{ from: location.pathname }}
        replace
      />
    );

  return (
    <div className={styles.container}>
      <ProfileMenu />
      <Outlet />
    </div>
  );
}
