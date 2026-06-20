import { getAnalytics } from "../../utils/analytics";

function AnalyticsPanel({ formData }) {
  const analytics = getAnalytics(formData);

  return (
    <div className="analytics-panel">
      <h3>Resume Content Analysis</h3>
      <p>Words: {analytics.words}</p>
      <p>Characters: {analytics.characters}</p>
      <p>Letters(Including Spaces): {analytics.lettersIncludingSpaces}</p>
      <p>Paragraphs: {analytics.paragraphs}</p>
      <p>Estimated Reading Time: {analytics.readingTime} minute(s)</p>
      <p>Recommended length: 300–700 words</p>
    </div>
  );
}

export default AnalyticsPanel;