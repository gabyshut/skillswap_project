export function findSubcategoryById(
  skills: Skill[],
  subcategoryId: number
): Subcategory | undefined {
  for (const skill of skills) {
    const found = skill.subcategories.find(sc => sc.id === subcategoryId);
    if (found) return found;
  }
  return undefined;
}