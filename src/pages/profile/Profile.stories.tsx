import type { Meta, StoryObj } from '@storybook/react-vite';
import ProfilePage from './ProfilePage.tsx';

const meta: Meta<typeof ProfilePage> = {
  title: 'UI/ProfilePage',
  component: ProfilePage,
  decorators: [
    Story => {
      const newUser = {
        id: 1,
        email: 'test@example.com',
        name: 'Миша',
        token: 'mock_token_1',
        password: '123456',
      };
      localStorage.setItem('token', newUser.token);
      localStorage.setItem('user', JSON.stringify(newUser));
      return <Story />;
    },
  ],
};

export default meta;

type Story = StoryObj<typeof ProfilePage>;

export const Default: Story = {
  args: {},
};
