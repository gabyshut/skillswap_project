import React, { useEffect, useMemo, useState } from 'react';
import usersJson from '../../../public/db/users.json';
import skillsJson from '../../../public/db/skills.json';
import { findSkillBySubcategoryId } from '../../shared/utils/findSkillBySubcategoryID';
import SkillsPageUI from './SkillsPageUI';
import { useParams } from 'react-router-dom';
import { useAuthContext } from '../../app/providers/auth/authProvider';
import { usersController } from '../../features/auth/usersController';

const usersData = usersJson as { users: User[] };
const skillsData = skillsJson as { skills: Skill[] };

export const SkillsPage: React.FC = () => {
  const { id: userId } = useParams<{ id: string }>();
  const { user: currentUser } = useAuthContext();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!userId) return;

    const user = usersController.getUserById(+userId);

    setUser(user);
  }, [userId]);

  const numericSkillId = user?.skillCanTeach[0].id || 0;

  const isCurrentUser = currentUser?.id === user?.id;

  const skill = findSkillBySubcategoryId(skillsData.skills, numericSkillId);

  const similarUsers = useMemo<User[]>(() => {
    if (!skill) return [];
    return usersData.users.filter(
      (user: User) =>
        user.id !== currentUser?.id &&
        user.skillCanTeach.some(s =>
          skill.subcategories.some(sub => s.id === sub.id)
        )
    );
  }, [currentUser?.id, skill]);

  {
    /**TODO: вставить реальные функции для обработки скила */
  }
  const handleEdit = (id: number) => {
    console.log(`Редактировать навык с id=${id}`);
  };

  const handleProposeExchange = (skillId: number, ownerId: number) => {
    console.log(`Предложить обмен навыком ${skillId} владельцу ${ownerId}`);
  };

  if (!user) {
    return <div>Навык не найден</div>;
  }

  return (
    <SkillsPageUI
      fromUserId={currentUser?.id}
      skillId={numericSkillId}
      mainUser={user}
      similarUsers={similarUsers.slice(0, 4)}
      isCurrentUser={isCurrentUser}
      onProposeExchange={handleProposeExchange}
      onEdit={handleEdit}
    />
  );
};
