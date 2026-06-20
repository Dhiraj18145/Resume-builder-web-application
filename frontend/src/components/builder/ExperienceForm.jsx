function ExperienceForm({ data, updateField }) {
  const addItem = () => {
    updateField("experience", [
      ...data,
      { role: "", company: "", duration: "", description: "" },
    ]);
  };

  const removeItem = (index) => {
    updateField("experience", data.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = value;
    updateField("experience", updated);
  };

  return (
    <div className="form-section">
      <h3>Experience</h3>
      {data.map((item, index) => (
        <div key={index} className="dynamic-card">
          <input
            placeholder="Role"
            value={item.role}
            onChange={(e) => handleChange(index, "role", e.target.value)}
          />
          <input
            placeholder="Company"
            value={item.company}
            onChange={(e) => handleChange(index, "company", e.target.value)}
          />
          <input
            placeholder="Duration"
            value={item.duration}
            onChange={(e) => handleChange(index, "duration", e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={item.description}
            onChange={(e) => handleChange(index, "description", e.target.value)}
          />
          <button type="button" onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={addItem}>Add Experience</button>
    </div>
  );
}

export default ExperienceForm;