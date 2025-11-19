
export interface Subcategory {
    id: number;
    name: string;
}


export interface Skill {
    id: number;
    name: string;
    subcategories: Subcategory[];
}

export interface FiltersState {
    all: boolean,
    wantToLearn: boolean;
    canTeach: boolean;
    selectedSubcategories: number[];
    gender: 'any' | 'male' | 'female';
    city: string;
}

export interface FiltersProps {
    skills: Skill[];
    onChange?: (filters: FiltersState) => void;
}