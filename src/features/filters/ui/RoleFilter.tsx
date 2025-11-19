import type { FC } from 'react';
import { Radiogroup } from '../../../shared/ui/radiogroup/radiogroup.tsx';

import type { UserRole } from '../../../shared/hooks/useFilter.tsx';

const roleFilterOptions = [
    { label: 'Всё', value: 'all' },
    { label: 'Хочу научиться', value: 'learn' },
    { label: 'Могу научить', value: 'teach' },
];

interface RoleFilterProps {
    selected: UserRole;
    onChange: (value: UserRole) => void;
}

export const RoleFilter: FC<RoleFilterProps> = ({
    selected = 'all',
    onChange,
}) => {
    return (
        <Radiogroup
            name={'role-filter'}
            options={roleFilterOptions}
            selected={selected}
            onChange={v => onChange(v as UserRole)}
        />
    );
};
