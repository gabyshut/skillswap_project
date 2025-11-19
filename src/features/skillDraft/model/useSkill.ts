import { useState, useCallback } from "react";
import type { SkillDraft } from "../../../types/registration";
import { useLocalList } from "../../../shared/hooks/useLocalList";

const SKILL_DRAFT_KEY = "registration_skill_draft";

export const useSkill = () => {
  const [skills, setSkills] = useLocalList<SkillDraft>(SKILL_DRAFT_KEY, []);
  const currentSkill = skills[0] || null;

  const [loading, setLoading] = useState<boolean>(false);

  const loadSkill = useCallback(async () => {
    setLoading(true);

     try {
      if (currentSkill) {
        return currentSkill;
      }

      // ❌ убрали мок — теперь просто возвращаем null
      return null;
    } catch (error) {
      console.error("Error loading skill:", error);
      return null;
    } finally {
      setLoading(false);
    }
  }, [currentSkill]);

const saveSkill = useCallback(
    async (skillData: SkillDraft) => {
      setLoading(true);
      try {
        setSkills([skillData]); // сохраняем в localStorage
        
        return true;
      } catch (error) {
        console.error("Error saving skill:", error);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [setSkills]
  );

  return {
    skill: currentSkill,
    loading,
    loadSkill,
    saveSkill,
  };
};
