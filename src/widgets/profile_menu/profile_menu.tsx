import { ProfileMenuItem } from './profile_menu-item.tsx';
import style from './profile_menu.module.css';
import request from '../../../public/assets/icons/request.svg';
import message from '../../../public/assets/icons/message.svg';
import like from '../../../public/assets/icons/like.svg';
import idea from '../../../public/assets/icons/idea.svg';
import user from '../../../public/assets/icons/user.svg';
import { routes } from '../../app/providers/router/routers.tsx';

const profileMenuItems = [
  {
    id: 'request',
    title: 'Заявки',
    icon: request,
  },
  {
    id: 'message',
    title: 'Мои обмены',
    icon: message,
    path: routes.profile.exchanges,
  },
  {
    id: 'like',
    title: 'Избранное',
    path: routes.profile.favorites,
    icon: like,
  },
  {
    id: 'idea',
    title: 'Мои навыки',
    icon: idea,
  },
  {
    id: 'myData',
    title: 'Личные данные',
    path: routes.profile.private,
    icon: user,
  },
];

export const ProfileMenu = () => {
  return (
    <aside className={style.profile_menu}>
      {profileMenuItems.map((item) => {
        return <ProfileMenuItem key={item.id} item={item} />;
      })}
    </aside>
  );
};
