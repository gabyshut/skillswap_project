export function findSkillBySubcategoryId(
  skills: Skill[],
  subcategoryId: number
): Skill | undefined {
  return skills.find((skill) =>
    skill.subcategories.some((sc) => sc.id === subcategoryId)
  );
}
