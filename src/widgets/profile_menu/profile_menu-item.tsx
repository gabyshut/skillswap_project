import { NavLink } from 'react-router-dom'
import style from './profile_menu.module.css'

export type ProfileMenuItem = {
  id: string
  title: string
  icon: string
  path?: string
}

type ProfileMenuItemProps = {
  item: ProfileMenuItem
  onClick?: (id: string) => void
}

export const ProfileMenuItem = ({ item }: ProfileMenuItemProps) => {
  if (item.path) {
    return (
      <NavLink
        to={item.path}
        className={({ isActive }) =>
          `${style.item} ${isActive ? style.item_is_active : ''}`
        }
        end
      >
        <img src={item.icon} alt={item.title} />
        <span className={style.item__title}>{item.title}</span>
      </NavLink>
    )
  }
  return (
    <li className={style.item}>
      <img src={item.icon} alt={item.title} />
      <span className={style.item__title}>{item.title}</span>
    </li>
  )
}
