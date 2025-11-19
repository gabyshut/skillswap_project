import { useEffect, useState } from 'react';

export const defaultFilterValues = {
    role: 'all' as UserRole,
    gender: '',
    skills: [] as number[],
    location: [] as string[],
    searchQuery: "",
};

export type UserRole = 'all' | 'teach' | 'learn';

export interface FiltersState {
    role: UserRole;
    gender: string;
    skills: number[];
    location: string[];
    searchQuery:string;
}

export function useFilters(
    initial?: Partial<FiltersState>,
    onFiltersChange?: (filters: FiltersState) => void
) {
    const [filters, setFilters] = useState<FiltersState>({
        ...defaultFilterValues,
        ...initial,
    });

    const updateFilter = <K extends keyof FiltersState>(
        key: K,
        value: FiltersState[K]
    ) => {
        setFilters(prev => {
            const newFilters = { ...prev, [key]: value };
            return newFilters;
        });
    };

    useEffect(() => {
        if (onFiltersChange) {
            onFiltersChange(filters);
        }
    }, [filters]);

    const clearFilter = () => {
        setFilters({ ...defaultFilterValues, ...initial });
    };

    return { filters, updateFilter, clearFilter };
}
