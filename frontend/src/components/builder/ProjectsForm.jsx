function ProjectsForm({ data, updateField }) {
  const addItem = () => {
    updateField("projects", [...data, { name: "", description: "", link: "" }]);
  };

  const removeItem = (index) => {
    updateField("projects", data.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = value;
    updateField("projects", updated);
  };

  return (
    <div className="form-section">
      <h3>Projects</h3>
      {data.map((item, index) => (
        <div key={index} className="dynamic-card">
          <input
            placeholder="Project Name"
            value={item.name}
            onChange={(e) => handleChange(index, "name", e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={item.description}
            onChange={(e) => handleChange(index, "description", e.target.value)}
          />
          <input
            placeholder="Project Link"
            value={item.link}
            onChange={(e) => handleChange(index, "link", e.target.value)}
          />
          <button type="button" onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={addItem}>Add Project</button>
    </div>
  );
}

export default ProjectsForm;