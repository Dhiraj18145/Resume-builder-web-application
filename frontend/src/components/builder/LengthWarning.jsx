import { getAnalytics } from "../../utils/analytics";

function LengthWarning({ formData }) {
  const analytics = getAnalytics(formData);

  if (analytics.words <= 700) return null;

  return (
    <div className="warning-box">
      <p>The recommended resume length is under 700 words.</p>
    </div>
  );
}

export default LengthWarning;