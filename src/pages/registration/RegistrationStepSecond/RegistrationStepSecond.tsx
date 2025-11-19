import React, { useState } from 'react';
import { FormInput } from '../../../shared/ui/form-input/form-input';
import style from './RegistrationStepSecond.module.css';
import EditIcon from '../../../../public/assets/icons/edit.svg';
import Button from '../../../shared/ui/Button/Button';
import { DayPickerUI } from '../../../shared/ui/date-picker/date-picker';
import { Dropdown } from '../../../shared/ui/Dropdown/Dropdown';

import genderAndCityData from '../../../public/db/filtersParametrs.json';
import skillsData from '../../../public/db/skills.json';

export const RegistrationStepSecond: React.FC<{
  name: string;
  birthday: string;
  gender: string;
  city: string;
  skillCategory: string;
  skillSubcategory: string;
  onChange: (field: string, value: string) => void;
  onNext?: () => void;
  onBack?: () => void;
}> = ({
  name,
  birthday,
  gender,
  city,
  skillCategory,
  skillSubcategory,
  onChange,
  onNext,
  onBack,
}) => {
  const [localSkillCategory, setLocalSkillCategory] = useState(skillCategory);
  const [localSkillSubcategory, setLocalSkillSubcategory] =
    useState(skillSubcategory);

  const [errors, setErrors] = useState<{
    name?: string;
    birthday?: string;
    gender?: string;
    city?: string;
    skillCategory?: string;
    skillSubcategory?: string;
  }>({});

  const genderOptions = genderAndCityData.gender.map((item) => item.name);
  const cityOptions = genderAndCityData.city.map((item) => item.name);
  const categoryOptions = skillsData.skills.map((item) => item.name);

  const handleDateChange = (date: Date | null) => {
    const dateString = date ? date.toLocaleDateString('ru-RU') : '';
    onChange('birthday', dateString);
  };

  const getDateFromString = (dateString: string): Date | null => {
    if (!dateString) return null;
    const [day, month, year] = dateString.split('.');
    return new Date(Number(year), Number(month) - 1, Number(day));
  };

  const handleGenderChange = (selected: string[]) => {
    onChange('gender', selected[0] || '');
  };

  const handleCityChange = (selected: string[]) => {
    onChange('city', selected[0] || '');
  };

  const handleCategoryChange = (selected: string[]) => {
    const newCategory = selected[0] || '';
    setLocalSkillCategory(newCategory);
    onChange('skillCategory', newCategory);

    if (newCategory !== localSkillCategory) {
      setLocalSkillSubcategory('');
      onChange('skillSubcategory', '');
    }
  };

  const handleSubcategoryChange = (selected: string[]) => {
    const newSubcategory = selected[0] || '';
    setLocalSkillSubcategory(newSubcategory);
    onChange('skillSubcategory', newSubcategory);
  };

  const currentCategory = localSkillCategory;
  const currentSubcategory = localSkillSubcategory;

  const getSubcategoryOptions = () => {
    if (!currentCategory) return [];
    const selectedCategory = skillsData.skills.find(
      (cat) => cat.name === currentCategory
    );
    return selectedCategory
      ? selectedCategory.subcategories.map((sub) => sub.name)
      : [];
  };

  const subcategoryOptions = getSubcategoryOptions();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!name) newErrors.name = 'Введите имя';
    if (!birthday) newErrors.birthday = 'Введите дату рождения';
    if (!gender) newErrors.gender = 'Выберите пол';
    if (!city) newErrors.city = 'Введите город';
    if (!currentCategory) newErrors.skillCategory = 'Введите категорию навыка';
    if (!currentSubcategory)
      newErrors.skillSubcategory = 'Введите подкатегорию навыка';

    setErrors(newErrors);

    // Если есть ошибки, не идём дальше
    if (Object.keys(newErrors).length > 0) return;

    onNext?.();
  };

  return (
    <form onSubmit={handleNext} className={style.form}>
      <div className={style.avatarBlock}>
        <button
          type="button"
          className={style.avatarButton}
          onClick={() => alert('Открыть выбор аватара')}
        ></button>
      </div>

      {/* Имя */}
      <FormInput
        label="Имя"
        name="name"
        type="text"
        placeholder="Введите имя"
        value={name}
        onChange={(e) => onChange('name', e.target.value)}
        error={!!errors.name}
        helperText={errors.name}
        icon={<img src={EditIcon} alt="edit" />}
      />

      {/* Дата рождения и пол */}
      <div className={style.birthday_gender_block}>
        <div className={style.birthday}>
          <label className={style.label}>Дата рождения</label>
          <DayPickerUI
            date={getDateFromString(birthday)}
            onChange={handleDateChange}
            helperText={errors.birthday}
            error={!!errors.birthday}
          />
        </div>
        <div className={style.gender}>
          <label className={style.label}>Пол</label>
          <Dropdown
            options={genderOptions}
            placeholder="Не указан"
            value={gender ? [gender] : []}
            onChange={handleGenderChange}
            multiple={false}
            showCloseIcon={true}
          />
        </div>
      </div>

      {/* Город */}
      <div>
        <label className={style.label}>Город</label>
        <Dropdown
          options={cityOptions}
          placeholder="Не указан"
          value={city ? [city] : []}
          onChange={handleCityChange}
          multiple={false}
          showCloseIcon={true}
        />
      </div>

      {/* Категория и подкатегория */}
      <div className={style.categorySelect}>
        <div>
          <label className={style.label}>
            Категория навыка, которому хотите научиться
          </label>
          <Dropdown
            options={categoryOptions}
            placeholder="Выберите категорию"
            value={currentCategory ? [currentCategory] : []}
            onChange={handleCategoryChange}
            multiple={false}
            showCloseIcon={true}
          />
          {errors.skillCategory && (
            <span className={style.errorText}>{errors.skillCategory}</span>
          )}
        </div>

        <div>
          <label className={style.label}>
            Подкатегория навыка, которому хотите научиться
          </label>
          <div
            style={{
              opacity: !currentCategory ? 0.5 : 1,
              pointerEvents: !currentCategory ? 'none' : 'auto',
            }}
          >
            <Dropdown
              options={subcategoryOptions}
              placeholder={
                currentCategory
                  ? 'Выберите подкатегорию'
                  : 'Сначала выберите категорию'
              }
              value={currentSubcategory ? [currentSubcategory] : []}
              onChange={handleSubcategoryChange}
              multiple={false}
              showCloseIcon={true}
            />
          </div>
          {errors.skillSubcategory && (
            <span className={style.errorText}>{errors.skillSubcategory}</span>
          )}
        </div>
      </div>

      {/* Кнопки */}
      <div className={style.buttons}>
        <Button
          text="Назад"
          color="secondary"
          className={style.back_button}
          onClick={onBack}
        />
        <Button
          text="Продолжить"
          color="primary"
          className={style.next_button}
          type="submit"
        />
      </div>
    </form>
  );
};
