import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from './routers';
import { Layout } from '../../layout/Layout';
import ProfilePage from '../../../pages/profile/ProfilePage';
import RegistrationPage from '../../../pages/registration/RegistrationPage';
import { CatalogPage } from '../../../pages/catalog/CatalogPage';
import ErrorPage from '../../../pages/error/ErrorPage';
import { SkillsPage } from '../../../pages/skills';
import { ProfileProtectedRoute } from './ProfileProtectedRoute';
import LoginPage from '../../../pages/login/ui/LoginPage';
import { FavoritesPage } from '../../../pages/favorites/FavoritesPage';
import { ProfileExchangesRequestsPage } from '../../../pages/requests/ProfileExchangesRequestsPage';

const router = createBrowserRouter([
  {
    path: routes.home,
    element: <Layout />,
    children: [
      { path: routes.home, element: <CatalogPage /> },
      { path: routes.catalog, element: <CatalogPage /> },
      { path: routes.users(), element: <SkillsPage /> },
      { path: routes.profile.public(), element: <ProfilePage /> },
      {
        element: <ProfileProtectedRoute />,
        children: [
          { path: routes.profile.private, element: <ProfilePage /> },
          { path: routes.profile.favorites, element: <FavoritesPage /> },
          {
            path: routes.profile.exchanges,
            element: <ProfileExchangesRequestsPage />,
          },
        ],
      },
      { path: routes.errorpage, element: <ErrorPage errorType='404' /> },
    ],
  },
  { path: routes.auth.login, element: <LoginPage /> },
  { path: routes.auth.register, element: <RegistrationPage /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
