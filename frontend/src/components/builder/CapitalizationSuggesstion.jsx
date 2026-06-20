function CapitalizationSuggestion({ originalText, suggestion }) {
  if (!originalText || originalText === suggestion) return null;

  return (
    <p className="suggestion">
      Suggestion: {suggestion}
    </p>
  );
}

export default CapitalizationSuggestion;