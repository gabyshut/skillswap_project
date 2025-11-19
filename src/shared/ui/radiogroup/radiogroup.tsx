import React from 'react';

import styles from './radiogroup.module.css';

type RadioGroupProps = {
    name: string;
    options: { label: string; value: string }[];
    selected: string;
    onChange: (value: string) => void;
    title?: string;
};

export const Radiogroup: React.FC<RadioGroupProps> = ({
    name,
    options,
    selected,
    onChange,
    title,
}) => {
    return (
        <div className={styles.container}>
            {title && <h3 className={styles.title}>{title}</h3>}
            <div className={styles.group}>
                {options.map(option => (
                    <label key={option.value} className={styles.label}>
                        <input
                            type='radio'
                            name={name}
                            value={option.value}
                            checked={selected === option.value}
                            onChange={() => onChange(option.value)}
                            className={styles.input}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </div>
    );
};
