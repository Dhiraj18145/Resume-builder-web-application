function CertificationsForm({ data, updateField }) {
  const addItem = () => {
    updateField("certifications", [...data, { name: "", issuer: "", year: "" }]);
  };

  const removeItem = (index) => {
    updateField("certifications", data.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...data];
    updated[index][field] = value;
    updateField("certifications", updated);
  };

  return (
    <div className="form-section">
      <h3>Certifications</h3>
      {data.map((item, index) => (
        <div key={index} className="dynamic-card">
          <input
            placeholder="Certification Name"
            value={item.name}
            onChange={(e) => handleChange(index, "name", e.target.value)}
          />
          <input
            placeholder="Issuer"
            value={item.issuer}
            onChange={(e) => handleChange(index, "issuer", e.target.value)}
          />
          <input
            placeholder="Year"
            value={item.year}
            onChange={(e) => handleChange(index, "year", e.target.value)}
          />
          <button type="button" onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={addItem}>Add Certification</button>
    </div>
  );
}

export default CertificationsForm;