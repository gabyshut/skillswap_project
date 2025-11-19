import style from './profile-info.module.css'
import { FormInput } from '../../../../shared/ui/form-input/form-input'
import EditIcon from '../../../../public/assets/icons/edit.svg?react'
import IconEditGallery from '../../../../public/assets/icons/gallery-edit.svg?react'
import defaultUserIcon from '../../../../public/assets/icons/default-user-icon.png'
import { useRef, useState } from 'react'
import Button from '../../../../shared/ui/Button/Button.tsx'
import {
  getUserLocalStorage,
  updateUserInStorage,
} from '../../../../shared/utils/getDataLocalStorage.ts'
import { convertFileToBase64 } from '../../../../shared/utils/convertFileToBase64.ts'
import { DayPickerUI } from '../../../../shared/ui/date-picker/date-picker.tsx'

import { Dropdown } from '../../../../shared/ui/Dropdown/Dropdown'
import genderAndCityData from '../../../../public/db/filtersParametrs.json'
const genderOptions = genderAndCityData.gender.map((item) => item.name)
const cityOptions = genderAndCityData.city.map((item) => item.name)

// важно: обновляем того же пользователя, которого читает Header
import { userModel } from '../../../../features/auth/register-wizard/userModel'

import * as yup from 'yup'
import { Controller, type SubmitHandler, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

interface FormValues {
  name: string
  email: string
  password?: string
  gender?: string
  location?: string
  description?: string
  birthDay?: Date | null
  avatarUrl?: string
}

const schema: yup.ObjectSchema<FormValues> = yup.object({
  name: yup.string().required('Имя обязательно'),
  email: yup
    .string()
    .email('Введите корректный email')
    .required('Почта обязательна'),
  password: yup.string().min(6, 'Минимум 6 символов').optional(),
  description: yup.string().max(500, 'Не более 500 символов').optional(),
  gender: yup.string().optional(),
  location: yup.string().optional(),
  birthDay: yup.date().nullable().optional(),
  avatarUrl: yup.string().optional(),
}) as yup.ObjectSchema<FormValues>

export const ProfileInfo = () => {
  const user = getUserLocalStorage()
  const currentAuthUser = userModel.getCurrent()

  const fileRef = useRef<HTMLInputElement | null>(null)
  const initialAvatar =
    (currentAuthUser?.avatarUrl ||
      (currentAuthUser as any)?.avatar ||
      user?.avatarUrl ||
      defaultUserIcon) as string

  const [avatar, setAvatar] = useState<string>(initialAvatar)
  const [showChangePasswordField, setChangePasswordField] = useState(false)

  const buildDefaultValues = (
    u: UserProfileInLocalStorage | null
  ): FormValues => ({
    name: u?.name || '',
    email: u?.email || '',
    password: '',
    gender: u?.gender || '',
    location: u?.location || '',
    description: u?.description || '',
    birthDay: u?.birthDay ? new Date(u.birthDay) : null,
    avatarUrl: u?.avatarUrl || '',
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
    setValue,
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: buildDefaultValues(user),
  })

  const syncAuthUser = (patch: Partial<User>) => {
    const prev = userModel.getCurrent()
    if (prev) {
      userModel.setCurrent({ ...prev, ...patch } as User)
    }
  }

  const onSubmit: SubmitHandler<FormValues> = data => {
    try {
      // обновляем профиль, который храните отдельно
      updateUserInStorage({ ...user, ...data, avatarUrl: avatar })
      // и того же пользователя, которого читает Header
      syncAuthUser({ avatarUrl: avatar } as Partial<User>)
      console.log('Сохранено:', data)
    } catch (error) {
      console.error('Ошибка при сохранении данных:', error)
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const base64 = await convertFileToBase64(file)
    setAvatar(base64)
    setValue('avatarUrl', base64)

    // сразу синхронизируем и локальный профиль, и currentUser для хедера
    updateUserInStorage({ ...user, avatarUrl: base64 })
    syncAuthUser({ avatarUrl: base64 } as Partial<User>)
  }

  return (
    <div className={style.profile_info}>
      <form className={style.form} onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <FormInput
              label="Почта"
              type="email"
              placeholder="Введите email"
              {...field}
              error={!!fieldState.error}
              helperText={fieldState.isTouched ? fieldState.error?.message : ''}
              icon={<EditIcon />}
            />
          )}
        />
        <span
          className={style.change_password}
          onClick={() => setChangePasswordField(prev => !prev)}
        >
          Изменить пароль
        </span>
        {showChangePasswordField && (
          <Controller
            control={control}
            name="password"
            render={({ field, fieldState }) => (
              <FormInput
                label="Пароль"
                type="password"
                placeholder="Введите ваш пароль"
                {...field}
                error={!!fieldState.error}
                helperText={
                  fieldState.isTouched ? fieldState.error?.message : ''
                }
              />
            )}
          />
        )}
        <Controller
          control={control}
          name="name"
          render={({ field, fieldState }) => (
            <FormInput
              label="Имя"
              type="text"
              placeholder="Введите имя"
              {...field}
              error={!!fieldState.error}
              helperText={fieldState.isTouched ? fieldState.error?.message : ''}
              icon={<EditIcon />}
            />
          )}
        />
        <div className={style.birthday_gender_block}>
          <div className={style.birthday}>
            <label className={style.label}>Дата рождения</label>
            <Controller
              control={control}
              name="birthDay"
              render={({ field, fieldState }) => (
                <DayPickerUI
                  date={field.value}
                  onChange={field.onChange}
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                />
              )}
            />
          </div>
          <div className={style.gender}>
            <label className={style.label}>Пол</label>
            <Controller
              control={control}
              name="gender"
              render={({ field }) => (
                <Dropdown
                  options={genderOptions}
                  placeholder="Не указан"
                  value={field.value ? [field.value] : []}
                  onChange={(selected) => field.onChange(selected?.[0] || '')}
                  multiple={false}
                />
              )}
            />
          </div>
        </div>
        <div>
          <label className={style.label}>Город</label>
          <Controller
            control={control}
            name="location"
            render={({ field }) => (
              <Dropdown
                options={cityOptions}
                placeholder="Не указан"
                value={field.value ? [field.value] : []}
                onChange={(selected) => field.onChange(selected?.[0] || '')}
                multiple={false}
              />
            )}
          />
        </div>
        <Controller
          control={control}
          name="description"
          render={({ field, fieldState }) => (
            <FormInput
              type="textarea"
              placeholder="Расскажите немного о себе"
              {...field}
              error={!!fieldState.error}
              helperText={fieldState.isTouched ? fieldState.error?.message : ''}
              icon={<EditIcon />}
            />
          )}
        />
        <Button
          text="Сохранить"
          color="primary"
          className={style.save_button}
          disabled={!isValid}
          type={'submit'}
        />
      </form>

      <div className={style.card}>
        <img src={avatar} alt="Аватар пользователя" className={style.avatar} />
        <IconEditGallery
          className={style.icon_edit_gallery}
          onClick={() => fileRef.current?.click()}
        />
        <input
          type="file"
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: 'none' }}
          ref={fileRef}
        />
      </div>
    </div>
  )
}
