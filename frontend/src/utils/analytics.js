export function getResumeText(data) {
  return [
    data.personalInfo?.fullName || "",
    data.personalInfo?.title || "",
    data.personalInfo?.summary || "",
    ...(data.education || []).map((item) => `${item.degree} ${item.institute} ${item.year}`),
    ...(data.experience || []).map((item) => `${item.role} ${item.company} ${item.description}`),
    ...(data.projects || []).map((item) => `${item.name} ${item.description}`),
    ...(data.skills || []),
    ...(data.certifications || []).map((item) => `${item.name} ${item.issuer}`),
  ].join(" ");
}

export function getAnalytics(data) {
  const text = getResumeText(data).trim();
  const words = text ? text.split(/\s+/).length : 0;
  const characters = text.length;
  const lettersIncludingSpaces = text.length;
  const paragraphs = text ? text.split(/\n+/).filter(Boolean).length : 1;
  const readingTime = Math.max(1, Math.ceil(words / 200));

  return {
    words,
    characters,
    lettersIncludingSpaces,
    paragraphs,
    readingTime,
  };
}