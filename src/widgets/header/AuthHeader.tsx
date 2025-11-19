import { useNavigate } from "react-router-dom";
import styles from "./AuthHeader.module.css";
import Notifications from "../notification/Notifications";
import { useClickOutside } from "../../shared/hooks/useClickOutside";
import { useEffect, useState } from "react";
import { flip, offset, shift, size, useFloating } from "@floating-ui/react";
import LogoutIcon from "../../../public/assets/icons/logout.svg?react";
import { useNotifications } from "../../features/notifications/model/useNotifications";
import { Link } from "react-router-dom";
import { routes } from "../../app/providers/router/routers";
import { useAuthContext } from "../../app/providers/auth/authProvider";

const PropfilePopup = ({
  onExitClick,
  onProfileClick,
}: {
  onExitClick: () => void;
  onProfileClick: () => void;
}) => {
  return (
    <div className={styles.propfilePopup}>
      <Link
        className={styles.profileLink}
        to={routes.profile.private}
        onClick={onProfileClick}
      >
        Личный кабинет
      </Link>
      <Link className={styles.profileLink} onClick={onExitClick} to={""}>
        Выйти из аккаунта <LogoutIcon />
      </Link>
    </div>
  );
};

type AuthHeaderProps = {
  name: string;
  avatar: string;
  onToggleTheme?: () => void;
  onOpenNotifications?: () => void;
  onOpenLikes?: () => void;
  onOpenProfile?: () => void;
};

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  name,
  avatar,
  onToggleTheme,
  onOpenLikes,
  onOpenProfile,
}) => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useClickOutside(() => setIsOpen(false));
  const [isProfilePopupOpen, setIsProfilePopupOpen] = useState(false);
  const profilePopupRef = useClickOutside(() => setIsProfilePopupOpen(false));

  const { notifications } = useNotifications();

  const { refs, floatingStyles } = useFloating({
    open: isProfilePopupOpen,
    onOpenChange: setIsProfilePopupOpen,
    placement: "bottom-end",
    middleware: [
      size({
        apply({ elements }) {
          // Change styles, e.g.
          Object.assign(elements.floating.style, {
            maxWidth: `${Math.max(0, 260)}px`,
            maxHeight: `${Math.max(0, 152)}px`,
          });
        },
      }),
      offset({ mainAxis: 20 }),
      flip(),
      shift(),
    ],
  });

  const handleLikesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(routes.profile.favorites);
    onOpenLikes?.();
  };

  const toggleNotificationList = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen((prev) => !prev);
  };

  /** Close select on ESC */
  useEffect(() => {
    const closeOnEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEsc);

    return () => {
      window.removeEventListener("keydown", closeOnEsc);
    };
  }, []);

  return (
    <div className={styles.authHeader} ref={dropdownRef}>
      <button
        className={`${styles.authHeaderButton} ${styles.authHeaderButtonTheme}`}
        onClick={onToggleTheme}
      ></button>

      <button
        disabled={notifications.length === 0}
        className={`${styles.authHeaderButton} ${styles.authHeaderButtonNotifications}`}
        onClick={toggleNotificationList}
      ></button>

      <button
        className={`${styles.authHeaderButton} ${styles.authHeaderButtonLikes}`}
        onClick={handleLikesClick}
      ></button>

      <button
        ref={refs.setReference}
        className={styles.authHeaderProfile}
        onClick={() => {
          setIsProfilePopupOpen((s) => !s);
          onOpenProfile?.();
        }}
      >
        <span className={styles.authHeaderName}>{name}</span>
        <img
          width="48"
          height="48"
          alt="User picture"
          className={styles.authHeaderAvatar}
          src={`/${avatar}`}
        />
      </button>
      {isOpen && (
        <div className={styles.dropdown}>
          <Notifications />
        </div>
      )}

      {isProfilePopupOpen && (
        <div
          ref={(el) => {
            refs.setFloating(el);
            profilePopupRef.current = el;
          }}
          className={styles.floating}
          style={{ ...floatingStyles, zIndex: 1000 }}
        >
          <PropfilePopup
            onExitClick={() => {
              logout();
              setIsProfilePopupOpen(false);
            }}
            onProfileClick={() => {
              setIsProfilePopupOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};
