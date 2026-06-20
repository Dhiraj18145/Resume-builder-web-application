import axios from "axios";

console.log("VITE_API_BASE_URL =", import.meta.env.VITE_API_BASE_URL);

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const createResume = (data) => API.post("/resume", data);
export const getResumeById = (id) => API.get(`/resume/${id}`);
export const updateResume = (id, data) => API.put(`/resume/${id}`, data);
export const deleteResume = (id) => API.delete(`/resume/${id}`);
export const getAllResumes = () => API.get("/resume");

export const generatePdf = (id) => API.post(`/resume/${id}/generate-pdf`);
export const downloadResume = (id) =>
  API.get(`/resume/${id}/download`, {
    responseType: "blob",
  });
export const sendEmailResume = (id, payload) => API.post(`/resume/${id}/share/email`, payload);
export const sendWhatsAppResume = (id, payload) => API.post(`/resume/${id}/share/whatsapp`, payload);

export const getShareHistory = (id) => API.get(`/resume/${id}/share-history`);
export const getDownloadCount = (id) => API.get(`/resume/${id}/downloads`);
export const getActivityLogs = (id) => API.get(`/resume/${id}/logs`);

export const getFeatureToggles = () => API.get("/admin/feature-toggles");
export const updateFeatureToggles = (payload) => API.put("/admin/feature-toggles", payload);

export default API;