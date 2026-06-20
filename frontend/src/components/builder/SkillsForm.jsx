function SkillsForm({ data, updateField }) {
  const addSkill = () => {
    updateField("skills", [...data, ""]);
  };

  const removeSkill = (index) => {
    updateField(
      "skills",
      data.filter((_, i) => i !== index)
    );
  };

  const handleChange = (index, value) => {
    const updated = [...data];
    updated[index] = value;
    updateField("skills", updated);
  };

  return (
    <div className="form-section">
      <h3>Skills</h3>
      {data.map((skill, index) => (
        <div key={index} className="dynamic-row">
          <input
            type="text"
            value={skill}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder="Enter skill"
          />
          <button type="button" onClick={() => removeSkill(index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={addSkill}>
        Add Skill
      </button>
    </div>
  );
}

export default SkillsForm;