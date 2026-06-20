import { toTitleCase } from "../../utils/formatters";
import CapitalizationSuggestion from "./CapitalizationSuggesstion";

function PersonalInfoForm({ data, updateField }) {
  const handleChange = (e) => {
    updateField("personalInfo", {
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="form-section">
      <h3>Personal Information</h3>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={data.fullName}
        onChange={handleChange}
      />

      <input
        type="date"
        name="dob"
        value={data.dob}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={data.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={data.phone}
        onChange={handleChange}
      />

      <input
        type="text"
        name="title"
        placeholder="Professional Title"
        value={data.title}
        onChange={handleChange}
      />

      <CapitalizationSuggestion
        originalText={data.title}
        suggestion={toTitleCase(data.title)}
      />

      <textarea
        name="summary"
        placeholder="Professional Summary"
        value={data.summary}
        onChange={handleChange}
      />
    </div>
  );
}

export default PersonalInfoForm;