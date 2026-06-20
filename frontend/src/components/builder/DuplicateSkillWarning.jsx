import { findDuplicateSkills } from "../../utils/duplicateChecker";

function DuplicateSkillWarning({ skills }) {
  const duplicates = findDuplicateSkills(skills);

  if (duplicates.length === 0) return null;

  return (
    <div className="warning-box">
      {duplicates.map((skill, index) => (
        <p key={index}>Duplicate skill detected: {skill}</p>
      ))}
    </div>
  );
}

export default DuplicateSkillWarning;
