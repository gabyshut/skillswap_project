import React from 'react';
import style from './filters.module.css';
import { Radiogroup } from '../../../shared/ui/radiogroup/radiogroup.tsx';

export const genderFilterOptions = [
    { label: 'Не имеет значения', value: '' },
    { label: 'Мужской', value: 'Мужской' },
    { label: 'Женский', value: 'Женский' },
];

interface GenderFilterProps {
    selected: string;
    onChange: (value: string) => void;
}

export const GenderFilter: React.FC<GenderFilterProps> = ({
    selected = '',
    onChange,
}) => {
    return (
        <div className={style.filterSection}>
            <h3 className={style.filterTitle}>Пол автора</h3>
            <Radiogroup
                name={'gender-filter'}
                options={genderFilterOptions}
                selected={selected}
                onChange={onChange}
            />
        </div>
    );
};
