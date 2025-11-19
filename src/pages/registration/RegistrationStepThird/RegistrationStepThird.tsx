import React, { useMemo, useState } from "react";
import { FormInput } from "../../../shared/ui/form-input/form-input";
import style from "./RegistrationStepThird.module.css";
import Button from "../../../shared/ui/Button/Button";
import { Dropdown } from "../../../shared/ui/Dropdown/Dropdown";
import skillsData from "../../../public/db/skills.json";

export const RegistrationStepThird: React.FC<{
  skillTitle: string;
  skillCategory: string;
  skillSubcategory: string;
  skillDescription: string;
  onChange: (field: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}> = ({
  skillTitle,
  skillCategory,
  skillSubcategory,
  skillDescription,
  onChange,
  onNext,
  onBack,
}) => {
  const [errors, setErrors] = useState<{
    skillTitle?: string;
    skillCategory?: string;
    skillSubcategory?: string;
    skillDescription?: string;
  }>({});

  const categoryOptions = useMemo(
    () => (skillsData as any).skills.map((x: any) => String(x?.name ?? "")),
    []
  );

  const selectedCategory = useMemo(
    () => (skillsData as any).skills.find((c: any) => String(c?.name ?? "") === String(skillCategory ?? "")),
    [skillCategory]
  );

  const subcategoryOptions = useMemo(
    () => (Array.isArray(selectedCategory?.subcategories) ? selectedCategory.subcategories.map((s: any) => String(s?.name ?? "")) : []),
    [selectedCategory]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    if (!skillTitle) newErrors.skillTitle = "Введите название навыка";
    if (!skillCategory) newErrors.skillCategory = "Выберите категорию";
    if (!skillSubcategory) newErrors.skillSubcategory = "Выберите подкатегорию";
    if (!skillDescription) newErrors.skillDescription = "Введите описание навыка";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onNext();
  };

  const handleCategoryChange = (selected: string[]) => {
    const v = selected?.[0] ?? "";
    onChange("skillCanTeach.category", v);
    onChange("skillCanTeach.subcategory", "");
  };

  const handleSubcategoryChange = (selected: string[]) => {
    const v = selected?.[0] ?? "";
    onChange("skillCanTeach.subcategory", v);
  };

  return (
    <form onSubmit={handleSubmit} className={style.form}>
      <FormInput
        label="Название навыка"
        name="skillTitle"
        type="text"
        placeholder="Введите название вашего навыка"
        value={skillTitle}
        onChange={(e) => onChange("skillCanTeach.title", e.target.value)}
        error={!!errors.skillTitle}
        helperText={errors.skillTitle}
      />

      <div className={style.dropdownBlock}>
        <span className={style.label}>Категория навыка</span>
        <Dropdown
          options={categoryOptions}
          placeholder="Выберите категорию навыка"
          value={skillCategory ? [skillCategory] : []}
          onChange={handleCategoryChange}
          multiple={false}
          showCloseIcon={true}
        />
        {errors.skillCategory && <span className={style.errorText}>{errors.skillCategory}</span>}
      </div>

      <div
        className={style.dropdownBlock}
        style={{ opacity: !skillCategory ? 0.5 : 1, pointerEvents: !skillCategory ? "none" : "auto" }}
      >
        <span className={style.label}>Подкатегория навыка</span>
        <Dropdown
          options={subcategoryOptions}
          placeholder={skillCategory ? "Выберите подкатегорию навыка" : "Сначала выберите категорию"}
          value={skillSubcategory ? [skillSubcategory] : []}
          onChange={handleSubcategoryChange}
          multiple={false}
          showCloseIcon={true}
        />
        {errors.skillSubcategory && <span className={style.errorText}>{errors.skillSubcategory}</span>}
      </div>

      <FormInput
        label="Описание навыка"
        name="skillDescription"
        type="text"
        placeholder="Коротко опишите, чему можете научить"
        value={skillDescription}
        onChange={(e) => onChange("skillCanTeach.description", e.target.value)}
        error={!!errors.skillDescription}
        helperText={errors.skillDescription}
      />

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
