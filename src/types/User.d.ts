type User = {
    email: string;
    id: number;
    avatarUrl: string;
    name: string;
    location: string;
    age: string;
    gender: 'Мужской' | 'Женский' | '';
    about?: string;
    skillCanTeach: Category[];
    images: string[];
    subcategoriesWantToLearn: Subcategory[];
};
