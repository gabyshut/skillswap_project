import { useState, type FC } from "react";
import style from "./filters.module.css";
import skillsData from "../../../public/db/skills.json";
import { Checkbox } from "../../../shared/ui/checkbox/checkbox.tsx";
import ChevronUp from "../../../public/assets/icons/chevron-up.svg?react";
import ChevronDown from "../../../public/assets/icons/chevron-down.svg?react";
interface SkillsFilterProps {
  selected: number[];
  onChange: (value: number[]) => void;
}

const categories = skillsData.skills;

export const SkillsFilter: FC<SkillsFilterProps> = ({
  selected = [],
  onChange,
}) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  const displayCategories = showAll ? categories : categories.slice(0, 3);

  const toggleCategoryExpand = (categoryId: number) => {
    setExpanded((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const isCategoryChecked = (skill: Skill) => {
    if (!skill.subcategories || skill.subcategories.length === 0) {
      return selected.includes(skill.id);
    }
    return skill.subcategories.every((sub: Subcategory) =>
      selected.includes(sub.id)
    );
  };

  const toggleCategory = (skill: Skill) => {
    if (!expanded) {
      toggleCategoryExpand(skill.id);
    }
    const subIds = skill.subcategories?.map((s: Subcategory) => s.id) || [
      skill.id,
    ];
    const allSelected = subIds.every((id) => selected.includes(id));

    const newSelected = allSelected
      ? selected.filter((id) => !subIds.includes(id))
      : [...selected, ...subIds.filter((id) => !selected.includes(id))];
    onChange(newSelected);
  };

  const toggleSkill = (skillId: number) => {
    onChange(
      selected.includes(skillId)
        ? selected.filter((skill) => skill !== skillId)
        : [...selected, skillId]
    );
  };

  return (
    <div className={style.filterSection}>
      <h3 className={style.filterTitle}>Навыки</h3>
      {displayCategories.map((category) => (
        <div key={category.id} className={style.category}>
          <div
            className={style.categoryHeader}
            onClick={() => toggleCategoryExpand(category.id)}
          >
            <Checkbox
              checkboxType={"remove"}
              label={category.name}
              isChecked={isCategoryChecked(category)}
              onChange={() => toggleCategory(category)}
            />
            {category.subcategories &&
              (expanded[category.id] ? (
                <ChevronUp className={style.chevronIcon} />
              ) : (
                <ChevronDown className={style.chevronIcon} />
              ))}
          </div>
          {expanded[category.id] && category.subcategories && (
            <div className={style.subcategoryList}>
              {category.subcategories.map((subcategory) => (
                <Checkbox
                  key={subcategory.id}
                  checkboxType="done"
                  label={subcategory.name}
                  isChecked={selected.includes(subcategory.id)}
                  onChange={() => toggleSkill(subcategory.id)}
                />
              ))}
            </div>
          )}
        </div>
      ))}
      <button
        type="button"
        className={style.toggleButton}
        onClick={() => {
          setShowAll(!showAll);
        }}
      >
        <span className={style.textToggle}>
          {showAll ? "Свернуть" : "Все категории"}
        </span>
        {showAll ? (
          <ChevronUp className={style.chevronIcon} />
        ) : (
          <ChevronDown className={style.chevronIcon} />
        )}
      </button>
    </div>
  );
};
