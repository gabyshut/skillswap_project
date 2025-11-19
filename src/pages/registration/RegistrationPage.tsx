import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegistrationStepFirst } from './RegistrationStepFirst/RegistrationStepFirst';
import { RegistrationStepSecond } from './RegistrationStepSecond/RegistrationStepSecond';
import { RegistrationStepThird } from './RegistrationStepThird/RegistrationStepThird';
import { RegistrationLayout } from './ui/RegistrationLayout';
import type { SkillDraft } from '../../types/registration';
import { SkillModal } from '../../shared/ui/ModalEditRegistration/SkillModal';
import { useSkill } from '../../features/skillDraft/model/useSkill';
import { useAuthContext } from '../../app/providers/auth/authProvider';
import { mockAuth } from '../../api/mockAuth';
import { userModel } from '../../features/auth/register-wizard/userModel';
import { setUserLocalStorage } from '../../shared/utils/getDataLocalStorage';

type RegistrationForm = {
  email: string;
  password: string;
  name: string;
  birthday: string;
  gender: string;
  city: string;
  skillCanTeach: SkillDraft;
};

export default function RegistrationPage() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { saveSkill } = useSkill();
  const { login } = useAuthContext();

  const [formData, setFormData] = useState<RegistrationForm>({
    email: '',
    password: '',
    name: '',
    birthday: '',
    gender: '',
    city: '',
    skillCanTeach: {
      title: '',
      description: '',
      category: '',
      subcategory: '',
      imageURL: [],
    },
  });

  const [isSkillModalOpen, setSkillModalOpen] = useState(false);

  const handleChange = (field: string, value: string | string[]) => {
    if (field.startsWith('skillCanTeach.')) {
      const key = field.split('.')[1] as keyof SkillDraft;
      setFormData((prev) => ({
        ...prev,
        skillCanTeach: { ...prev.skillCanTeach, [key]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  
  const handleSkillDescriptionApply = (nextDescription: string) => {
    setFormData((prev) => ({
      ...prev,
      skillCanTeach: {
        ...prev.skillCanTeach,
        description: nextDescription,
      },
    }));
  };

  const handleNext = async () => {
    if (step === 3) {
      await saveSkill(formData.skillCanTeach);
      setSkillModalOpen(true); 
    } else {
      setStep((p) => p + 1);
    }
  };

  const handleBack = () => setStep((p) => p - 1);
  const handleSkillModalClose = () => setSkillModalOpen(false);

  const handleComplete = async () => {
  
    await mockAuth.register({
      email: formData.email,
      password: formData.password,
      token: '',
      name: formData.name,
      avatarUrl: '',
      location: formData.city,
      age: formData.birthday,
      gender: formData.gender as 'Мужской' | 'Женский',
      about: formData.skillCanTeach.description,
      skillCanTeach: [{ id: Date.now(), name: formData.skillCanTeach.title }],
      images: formData.skillCanTeach.imageURL,
    });

    
    await login(formData.email, formData.password);

   
    try {
      const users = (mockAuth as any).readUsers?.() as any[] | undefined;
      const me = users?.find((u) => u?.email === formData.email);
      if (me) {
        const all = userModel.getAll();
        if (!all.some((u) => u.email === me.email)) {
          userModel.add(me as unknown as User);
        }
        userModel.setCurrent(me as unknown as User);
      }
    } catch {}

    
    const birth = formData.birthday
      ? (() => {
          const parts = formData.birthday.split('.');
          if (parts.length === 3) {
            const [dd, mm, yyyy] = parts;
            const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
            return isNaN(d.getTime()) ? null : d;
          }
          const d = new Date(formData.birthday);
          return isNaN(d.getTime()) ? null : d;
        })()
      : null;

    setUserLocalStorage({
      id: String(Date.now()),
      email: formData.email,
      password: formData.password,
      name: formData.name,
      birthDay: birth,
      gender: formData.gender,
      location: formData.city,
      description: formData.skillCanTeach.description,
      avatarUrl: formData.skillCanTeach.imageURL?.[0] || '',
    });

   
    setSkillModalOpen(false);
    navigate('/', { replace: true });
  };

  const right = [
    {
      image: '../../../public/assets/registration/registration1.svg',
      title: 'Добро пожаловать в SkillSwap!',
      subtitle: 'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
    },
    {
      image: '../../../public/assets/registration/registration2.svg',
      title: 'Расскажите о себе',
      subtitle: 'Добавьте немного информации, чтобы пользователи могли вас найти',
    },
    {
      image: '../../public/assets/registration/registration3.svg',
      title: 'Укажите, чем вы готовы поделиться',
      subtitle: 'Так другие люди смогут увидеть ваши предложения и предложить вам обмен!',
    },
  ];

  const left = [
    <RegistrationStepFirst
      key="step1"
      email={formData.email}
      password={formData.password}
      existingEmails={[]}
      onChange={handleChange}
      onNext={handleNext}
    />,
    <RegistrationStepSecond
      key="step2"
      name={formData.name}
      birthday={formData.birthday}
      gender={formData.gender}
      city={formData.city}
      skillCategory={formData.skillCanTeach.category}
      skillSubcategory={formData.skillCanTeach.subcategory}
      onChange={handleChange}
      onNext={handleNext}
      onBack={handleBack}
    />,
    <RegistrationStepThird
      key="step3"
      skillTitle={formData.skillCanTeach.title}
      skillCategory={formData.skillCanTeach.category}
      skillSubcategory={formData.skillCanTeach.subcategory}
      skillDescription={formData.skillCanTeach.description}
      onChange={(field, value) => handleChange(field, value)}
      onNext={handleNext}
      onBack={handleBack}
    />,
  ];

  return (
    <>
      <RegistrationLayout
        title={`Шаг ${step} из 3`}
        left={left[step - 1]}
        right={right[step - 1]}
        onClose={() => navigate(-1)}
      />

      <SkillModal
        isOpen={isSkillModalOpen}
        onClose={handleSkillModalClose}
        onComplete={handleComplete}
        onApplyDescription={handleSkillDescriptionApply}
        prefill={{
          title: formData.skillCanTeach.title,
          description: formData.skillCanTeach.description,
          category: formData.skillCanTeach.category,
          subcategory: formData.skillCanTeach.subcategory,
          imageURL: Array.isArray(formData.skillCanTeach.imageURL) ? formData.skillCanTeach.imageURL : [],
        }}
      />
    </>
  );
}
