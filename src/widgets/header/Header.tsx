import { useEffect, useState } from 'react';
import headerStyles from './Header.module.css';
import { InputSearch } from '../../features/search/ui/SearchInput';
import Button from '../../shared/ui/Button/Button';
import SkillListPopup from '../../entities/skill/ui/skill-list-popup/SkillListPopup';
import { AuthHeader } from './AuthHeader';
import { useLocation, useNavigate } from 'react-router-dom';
import { useClickOutside } from '../../shared/hooks/useClickOutside';
import { routes } from '../../app/providers/router/routers';
import { useAuthContext } from '../../app/providers/auth/authProvider';
import { useSearchParams } from 'react-router-dom';

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSkillListOpen, setIsSkillListOpen] = useState(false);

  const dropdownRef = useClickOutside(() => {
    setIsSkillListOpen(false);
  });

  const { user } = useAuthContext();

  const toggleSelectList = (e: React.MouseEvent) => {
    e.preventDefault();

    setIsSkillListOpen((prev) => !prev);
  };

  const handleSearchChange = (query: string) => {
    if (query) {
      searchParams.set('search', query);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  /** Close select on ESC */
  useEffect(() => {
    const closeOnEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSkillListOpen(false);
      }
    };

    window.addEventListener('keydown', closeOnEsc);

    return () => {
      window.removeEventListener('keydown', closeOnEsc);
    };
  }, []);

  return (
    <header className={headerStyles.header} ref={dropdownRef}>
      <div>
        <div className={headerStyles.logo}>
          <a onClick={() => navigate('/')} className="">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              className={headerStyles.logoIcon}
            >
              <rect width="40" height="40" fill="currentColor" rx="20" />
              <path
                fill="#fff"
                d="M20 10s.552 5.15 2.7 7.3C24.85 19.447 30 20 30 20s-5.15.552-7.3 2.7C20.553 24.85 20 30 20 30s-.552-5.15-2.7-7.3C15.15 20.553 10 20 10 20s5.15-.552 7.3-2.7C19.447 15.15 20 10 20 10Z"
              />
            </svg>
            <span className={headerStyles.textLogo}>SkillSwap</span>
          </a>
        </div>
      </div>

      <div>
        <ul className={headerStyles.menu}>
          <li role="tab">
            <div>
              <a href="#">О проекте</a>
            </div>
          </li>
          <li>
            <div>
              <a href="#" onClick={toggleSelectList}>
                Все навыки
                <svg
                  width="16"
                  height="8"
                  viewBox="0 0 16 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`${headerStyles.chevronDown} ${isSkillListOpen ? headerStyles.open : ''}`}
                >
                  <path
                    d="M8 7.93539C7.35391 7.93539 6.70782 7.68618 6.21863 7.197L0.20075 1.17912C-0.0669166 0.91145 -0.0669166 0.468416 0.20075 0.20075C0.468416 -0.0669166 0.911451 -0.0669166 1.17912 0.20075L7.197 6.21863C7.64003 6.66167 8.35997 6.66167 8.803 6.21863L14.8209 0.20075C15.0885 -0.0669166 15.5316 -0.0669166 15.7992 0.20075C16.0669 0.468416 16.0669 0.91145 15.7992 1.17912L9.78137 7.197C9.29218 7.68618 8.64609 7.93539 8 7.93539Z"
                    fill="currentColor"
                  />
                </svg>
              </a>

              {isSkillListOpen && (
                <div className={headerStyles.dropdown}>
                  <SkillListPopup />
                </div>
              )}
            </div>
          </li>
        </ul>
      </div>

      <InputSearch onSearchChange={handleSearchChange} />

      {user ? (
        <>
          <AuthHeader
            name={user.name}
            avatar={user.avatarUrl}
            onOpenProfile={() => {
              setIsSkillListOpen(false);
            }}
            onOpenLikes={() => navigate('/profile/favorites')}
            onOpenNotifications={() => alert('Notification')}
            onToggleTheme={() => alert('togge theme')}
          />
        </>
      ) : (
        <>
          <div>
            <button className={headerStyles.moon}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.4255 20C10.2674 20 10.1092 20 9.95112 19.9907C4.74232 19.7582 0.389249 15.5632 0.0264936 10.4474C-0.289755 6.05715 2.24954 1.95522 6.34216 0.234459C7.50484 -0.249215 8.11874 0.122842 8.37918 0.392583C8.63962 0.653023 9.00237 1.25762 8.5187 2.36449C8.09083 3.35044 7.8769 4.4015 7.8862 5.48047C7.90481 9.601 11.3277 13.0983 15.5041 13.2658C16.1087 13.2937 16.704 13.2472 17.2806 13.1448C18.5084 12.9216 19.02 13.4146 19.2153 13.7308C19.4107 14.0471 19.6339 14.7261 18.8898 15.7306C16.9179 18.4281 13.7833 20 10.4255 20ZM1.41241 10.3451C1.72866 14.7726 5.50504 18.4002 10.0069 18.5955C13.0671 18.7443 15.9691 17.3491 17.755 14.9121C17.8945 14.7168 17.9597 14.5773 17.9876 14.5029C17.9038 14.4936 17.755 14.4843 17.5225 14.5308C16.8435 14.6517 16.1366 14.6982 15.439 14.6703C10.5278 14.475 6.50959 10.3544 6.48169 5.49907C6.48169 4.21547 6.73283 2.97838 7.2444 1.8157C7.33742 1.61107 7.35602 1.47155 7.36532 1.39714C7.28161 1.39714 7.13279 1.41574 6.89095 1.51806C3.3471 3.00629 1.15197 6.55943 1.41241 10.3451Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>

          <div className={headerStyles.button}>
            <Button
              onClick={() =>
                navigate(routes.auth.login, {
                  state: { from: location.pathname },
                })
              }
              text="Войти"
              color="secondary"
            />
            <Button
              onClick={() => {
                navigate(routes.auth.register);
              }}
              text="Зарегистрироваться"
              color="primary"
            />
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
