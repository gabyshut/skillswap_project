import style from '../filters.module.css';
import { RoleFilter } from '../RoleFilter.tsx';
import { SkillsFilter } from '../SkillsFilter.tsx';
import Cross from '../../../../public/assets/icons/cross.svg?react';
import { GenderFilter } from '../GenderFilter.tsx';
import { LocationFilter } from '../LocationFilter.tsx';
import {
    defaultFilterValues,
    type FiltersState,
} from '../../../../shared/hooks/useFilter.tsx';

interface FiltersPanelProps {
    filters: FiltersState;
    onChange: (filter: keyof typeof defaultFilterValues, value: any) => void;
    onClearClick: () => void;
}

export const FiltersPanel = ({
    filters,
    onChange,
    onClearClick,
}: FiltersPanelProps) => {
    const filtersCounter = Object.keys(filters).filter(key => {
        const value = filters[key as keyof typeof filters];
        const defaultValue = defaultFilterValues[key as keyof typeof filters];

        if (Array.isArray(value)) return value.length > 0;
        return value !== defaultValue;
    }).length;

    return (
        <div className={style.container}>
            <div className={style.header}>
                <h2 className={style.title}>
                    Фильтры
                    {filtersCounter > 0 && (
                        <span className={style.filtersCounter}>
                            ({filtersCounter})
                        </span>
                    )}
                </h2>
                {filtersCounter > 0 && (
                    <button
                        className={style.resetButton}
                        onClick={onClearClick}
                    >
                        Сбросить
                        <Cross className={style.resetIcon} />
                    </button>
                )}
            </div>
            <RoleFilter
                selected={filters.role}
                onChange={value => onChange('role', value)}
            />
            <SkillsFilter
                selected={filters.skills}
                onChange={value => onChange('skills', value)}
            />
            <GenderFilter
                selected={filters.gender}
                onChange={value => {
                    onChange('gender', value);
                }}
            />
            <LocationFilter
                selected={filters.location}
                onChange={value => {
                    onChange('location', value);
                }}
            />
        </div>
    );
};
