import type { Meta, StoryObj } from '@storybook/react';
import { CategoryList } from './CategoryList';

const mockUsers: User[] = [
    {
        id: 1,
        name: 'Иван Петров',
        avatarUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
        location: 'Москва',
        age: '29 лет',
        gender: 'Мужской',
        email: 'test@email.com',
        skillCanTeach: [
            { id: 1, name: 'JavaScript' },
            { id: 2, name: 'HTML' },
            { id: 3, name: 'CSS' },
        ],
        images: ['https://placehold.co/300x200'],
        subcategoriesWantToLearn: [
            { id: 1, name: 'React' },
            { id: 2, name: 'TypeScript' },
        ],
    },
    {
        id: 2,
        name: 'Анна Смирнова',
        avatarUrl: 'https://randomuser.me/api/portraits/women/2.jpg',
        location: 'Санкт-Петербург',
        age: '25 лет',
        gender: 'Женский',
        email: 'test@email.com',
        skillCanTeach: [
            { id: 4, name: 'SQL' },
            { id: 5, name: 'Excel' },
        ],
        images: ['https://placehold.co/300x200'],
        subcategoriesWantToLearn: [
            { id: 3, name: 'Python' },
            { id: 4, name: 'Data Science' },
        ],
    },
    {
        id: 3,
        name: 'Павел Иванов',
        avatarUrl: 'https://randomuser.me/api/portraits/men/3.jpg',
        location: 'Новосибирск',
        age: '32 года',
        gender: 'Мужской',
        email: 'test@email.com',
        skillCanTeach: [
            { id: 6, name: 'Figma' },
            { id: 7, name: 'Illustrator' },
        ],
        images: ['https://placehold.co/300x200'],
        subcategoriesWantToLearn: [{ id: 5, name: 'UI/UX Design' }],
    },
];

const meta: Meta<typeof CategoryList> = {
    title: 'Entities/CategoryList',
    component: CategoryList,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
    argTypes: {
        name: { control: 'text', description: 'Название категории' },
        onClick: { action: 'clicked', description: 'Кнопка "Смотреть всё"' },
    },
};

export default meta;
type Story = StoryObj<typeof CategoryList>;

export const Default: Story = {
    args: {
        name: 'Наставники',
        items: mockUsers,
    },
};
