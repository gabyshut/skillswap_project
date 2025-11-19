import styles from "./Footer.module.css";
import logo from "../../../stories/assets/logo.svg";
import { useEffect, useState } from "react";

export default function Footer() {
  const [visible, setVisible] = useState(false);
  const [hasShadow, setHasShadow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const bodyHeight = document.body.scrollHeight;

      setVisible(scrollTop > 0);

      setHasShadow(scrollTop === 0 || scrollTop + windowHeight < bodyHeight);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer
      className={`${styles.footer} ${visible ? styles["footerVisible"] : ""} ${
        hasShadow ? styles["footerShadow"] : ""
      }`}
    >
      <div className={styles.footerContainer}>
        <div className={styles.footerLogo}>
          <a href="#" className={styles.footerLogoLink}>
            <img
              className={styles.footerLogoIcon}
              src={logo}
              alt="логотип SkillSwap"
            />
          </a>
          <span className={styles.textLogo}>SkillSwap</span>
        </div>

        <nav className={styles.footerMenu}>
          <ul className={styles.footerMenuList}>
            <li className={styles.footerMenuList}>
              <a className={styles.footerMenuLink} href="#">
                О проекте
              </a>
            </li>
            <li className={styles.footerMenuList}>
              <a className={styles.footerMenuLink} href="#">
                Все навыки
              </a>
            </li>
          </ul>

          <ul className={styles.footerMenuList}>
            <li className={styles.footerMenuList}>
              <a className={styles.footerMenuLink} href="#">
                Контакты
              </a>
            </li>
            <li className={styles.footerMenuList}>
              <a className={styles.footerMenuLink} href="#">
                Блог
              </a>
            </li>
          </ul>

          <ul className={styles.footerMenuList}>
            <li className={styles.footerMenuList}>
              <a className={styles.footerMenuLink} href="#">
                Политика конфиденциальности
              </a>
            </li>
            <li className={styles.footerMenuList}>
              <a className={styles.footerMenuLink} href="#">
                Пользовательское соглашение
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className={styles.footerBottom}>
        <p>SkillSwap — 2025</p>
      </div>
    </footer>
  );
}
