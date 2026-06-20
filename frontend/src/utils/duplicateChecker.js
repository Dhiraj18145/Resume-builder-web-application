export function findDuplicateSkills(skills) {
  const normalized = skills.map((skill) => skill.trim().toLowerCase()).filter(Boolean);
  const seen = new Set();
  const duplicates = new Set();

  normalized.forEach((skill) => {
    if (seen.has(skill)) {
      duplicates.add(skill);
    } else {
      seen.add(skill);
    }
  });

  return Array.from(duplicates);
}