function EducationForm({ data, updateField }) {
  const addItem = () => {
    updateField("education", [...data, { degree: "", institute: "", year: "" }]);
  };

  const removeItem = (index) => {
    updateField("education", data.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = value;
    updateField("education", updated);
  };

  return (
    <div className="form-section">
      <h3>Education</h3>
      {data.map((item, index) => (
        <div key={index} className="dynamic-card">
          <input
            placeholder="Degree"
            value={item.degree}
            onChange={(e) => handleChange(index, "degree", e.target.value)}
          />
          <input
            placeholder="Institute"
            value={item.institute}
            onChange={(e) => handleChange(index, "institute", e.target.value)}
          />
          <input
            placeholder="Year"
            value={item.year}
            onChange={(e) => handleChange(index, "year", e.target.value)}
          />
          <button type="button" onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={addItem}>Add Education</button>
    </div>
  );
}

export default EducationForm;