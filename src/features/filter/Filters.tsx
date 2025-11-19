import { useState, useEffect } from "react";
import styles from "./Filters.module.css";
import type { FiltersProps, FiltersState } from "./types";
import { SkillsFilter } from "./components/SkillsFilter";
import { GenderFilter } from "./components/GenderFilter";
import { CityFilter } from "./components/CityFilter";


export default function Filters({ skills, onChange }: FiltersProps) {
  const [filters, setFilters] = useState<FiltersState>({
    all: false,
    wantToLearn: false,
    canTeach: false,
    selectedSubcategories: [],
    gender: "any",
    city: "",
  });

  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
  const [citiesExpanded, setCitiesExpanded] = useState(false);

  const toggleAll = () => {
    const newValue = !filters.all;
    setFilters((prev) => ({
      ...prev,
      all: newValue,
      wantToLearn: newValue,
      canTeach: newValue,
    }));
  };

  const toggleWantToLearn = () => {
    const newValue = !filters.wantToLearn;
    setFilters((prev) => ({
      ...prev,
      wantToLearn: newValue,
      all: newValue && prev.canTeach,
    }));
  };

  const toggleCanTeach = () => {
    const newValue = !filters.canTeach;
    setFilters((prev) => ({
      ...prev,
      canTeach: newValue,
      all: newValue && prev.wantToLearn,
    }));
  };

  const toggleSubcategory = (id: number) => {
    setFilters((prev) => {
      const selected = prev.selectedSubcategories.includes(id)
        ? prev.selectedSubcategories.filter((i) => i !== id)
        : [...prev.selectedSubcategories, id];
      return { ...prev, selectedSubcategories: selected };
    });
  };

  const toggleCategory = (id: number) => {
    setExpandedCategories((prev) =>
      prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setFilters({
      all: false,
      wantToLearn: false,
      canTeach: false,
      selectedSubcategories: [],
      gender: "any",
      city: "",
    });
    setExpandedCategories([]);
    setCitiesExpanded(false);
  };

  const activeCount =
    (filters.wantToLearn ? 1 : 0) +
    (filters.canTeach ? 1 : 0) +
    filters.selectedSubcategories.length +
    (filters.gender !== "any" ? 1 : 0) +
    (filters.city !== "" ? 1 : 0);

  useEffect(() => {
    if (onChange) {
      onChange(filters);
    }
  }, [filters, onChange]);

  const cities = [
    "Москва",
    "Санкт-Петербург",
    "Новосибирск",
    "Екатеринбург",
    "Казань",
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h3 className={styles.title}>Фильтры ({activeCount})</h3>
        <button className={styles.button} onClick={resetFilters}>
          Сбросить
        </button>
      </div>

      {/* Блок чекбоксов */}
      <div className={styles.section}>
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={filters.wantToLearn && filters.canTeach}
            onChange={toggleAll}
          />
          Всё
        </label>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={filters.wantToLearn}
            onChange={toggleWantToLearn}
          />
          Хочу научиться
        </label>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={filters.canTeach}
            onChange={toggleCanTeach}
          />
          Могу научить
        </label>
      </div>

      <SkillsFilter
        skills={skills}
        expandedCategories={expandedCategories}
        onToggleCategory={toggleCategory}
        onToggleSubcategory={toggleSubcategory}
        selectedSubcategories={filters.selectedSubcategories}
      />

      <GenderFilter
        value={filters.gender}
        onChange={(gender) => setFilters((prev) => ({ ...prev, gender }))}
      />

      <CityFilter
        cities={cities}
        expanded={citiesExpanded}
        selected={filters.city}
        onToggleExpand={() => setCitiesExpanded(!citiesExpanded)}
        onSelectCity={(city) => setFilters((prev) => ({ ...prev, city }))}
      />
    </div>
  );
}
