function FeatureGuard({ enabled, children }) {
  if (!enabled) return null;
  return children;
}

export default FeatureGuard;