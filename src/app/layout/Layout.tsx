import { Outlet } from 'react-router-dom';
import Footer from '../../shared/ui/Footer/Footer';

import Header from '../../widgets/header/Header';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <div>
      <div className={styles.container}>
        <Header />
        <div className={styles.layoutPage}>
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
}
