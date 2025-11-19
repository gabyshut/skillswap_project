import  { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react';
import { Dropdown } from './Dropdown';
import type { DropdownProps } from './Dropdown';

const meta: Meta<DropdownProps> = {
  title: 'Shared/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
};

export default meta;

const Template: StoryFn<DropdownProps> = (args) => {
  const [selected, setSelected] = useState<string[]>([]);
  return <Dropdown {...args} value={selected} onChange={setSelected} />;
};

export const SingleSelect = Template.bind({});
SingleSelect.args = {
  options: ['Санкт-Петербург', 'Самара', 'Саратов'],
  placeholder: 'Не указан',
  multiple: false,
  showCloseIcon: true,
};

export const SingleSelect2 = Template.bind({});
SingleSelect2.args = {
  options: ['Мужской', 'Женский'],
  placeholder: 'Не указан',
  multiple: false,
  showCloseIcon: true,
};

export const MultiSelect = Template.bind({});
MultiSelect.args = {
  options: [
    'Рисование и иллюстрация',
    'Фотография',
    'Видеомонтаж',
    'Музыка и звук',
    'Актёрское мастерство',
  ],
  placeholder: 'Выберите подкатегорию',
  multiple: true,
  showCloseIcon: false,
};
