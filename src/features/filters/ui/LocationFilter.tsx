import React, { useState } from 'react';
import style from './filters.module.css';

import { Checkbox } from '../../../shared/ui/checkbox/checkbox.tsx';
import ChevronUp from '../../../public/assets/icons/chevron-up.svg?react';
import ChevronDown from '../../../public/assets/icons/chevron-down.svg?react';

export const locationFilterOptions = [
    'Москва',
    'Санкт-Петербург',
    'Новосибирск',
    'Екатеринбург',
    'Казань',
];

interface LocationFilterProps {
    selected: string[];
    onChange: (value: string[]) => void;
}

export const LocationFilter: React.FC<LocationFilterProps> = ({
    selected,
    onChange,
}) => {
    const [showAll, setShowAll] = useState(false);
    const displayedLocations = showAll
        ? locationFilterOptions
        : locationFilterOptions.slice(0, 5);
    const handleCityToggle = (location: string) => {
        const newSelection = selected.includes(location)
            ? selected.filter(c => c !== location)
            : [...selected, location];
        onChange(newSelection);
    };

    return (
        <div className={style.filterSection}>
            <h3 className={style.filterTitle}>Город</h3>
            <div className={style.locationList}>
                {displayedLocations.map(location => (
                    <Checkbox
                        key={location}
                        checkboxType={'remove'}
                        label={location}
                        isChecked={selected.includes(location)}
                        onChange={() => handleCityToggle(location)}
                    />
                ))}
            </div>
            <button
                type={'button'}
                className={style.toggleButton}
                onClick={() => setShowAll(!showAll)}
            >
                <span className={style.textToggle}>
                    {showAll ? 'Свернуть' : 'Все города'}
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
