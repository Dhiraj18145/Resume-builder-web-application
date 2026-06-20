import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  createResume,
  updateResume,
  generatePdf,
  sendEmailResume,
  sendWhatsAppResume,
  getFeatureToggles,
} from "../api/resumeApi";

import PersonalInfoForm from "../components/builder/PersonalInfoForm";
import EducationForm from "../components/builder/EducationForm";
import ExperienceForm from "../components/builder/ExperienceForm";
import SkillsForm from "../components/builder/SkillsForm";
import ProjectsForm from "../components/builder/ProjectsForm";
import CertificationsForm from "../components/builder/CertificationsForm";
import ResumePreview from "../components/builder/ResumePreview";
import AnalyticsPanel from "../components/builder/AnalyticsPanel";
import DuplicateSkillWarning from "../components/builder/DuplicateSkillWarning";
import LengthWarning from "../components/builder/LengthWarning";
import LastEdited from "../components/builder/LastEdited";
import FeatureGuard from "../components/common/FeatureGuard";

function ResumeBuilderPage() {
  const [resumeId, setResumeId] = useState(null);
  const [features, setFeatures] = useState({});
  const [lastEdited, setLastEdited] = useState(new Date());

  const [formData, setFormData] = useState({
    personalInfo: {
      fullName: "",
      dob: "",
      email: "",
      phone: "",
      title: "",
      summary: "",
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
  });

  useEffect(() => {
    fetchFeatureToggles();
  }, []);

  const fetchFeatureToggles = async () => {
    try {
      const res = await getFeatureToggles();
      setFeatures(res.data);
    } catch (error) {
      console.error("Failed to fetch feature toggles", error);
    }
  };

  const updateField = (section, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: value,
    }));
    setLastEdited(new Date());
  };

  const handleCreateResume = async () => {
  try {
    console.log("Sending formData:", formData);
    const res = await createResume(formData);
    console.log("Create response:", res.data);

    const returnedId =
      res.data.resumeId || res.data._id || res.data.data?.resumeId || res.data.data?._id;

    setResumeId(returnedId);
    toast.success(`Resume created successfully! ID: ${returnedId}`);
  } catch (error) {
    console.error("Create Resume Error:", error.response?.data || error.message);
    toast.error(error.response?.data?.message || "Failed to create resume");
  }
};

const handleUpdateResume = async () => {
  if (!resumeId) {
    toast.error("Create resume first");
    return;
  }

  try {
    console.log("Updating resumeId:", resumeId);
    console.log("Updating formData:", formData);

    const res = await updateResume(resumeId, formData);
    console.log("Update response:", res.data);

    toast.success("Resume updated successfully");
  } catch (error) {
    console.error("Update Resume Error:", error.response?.data || error.message);
    toast.error(error.response?.data?.message || "Failed to update resume");
  }
};


  const handleGeneratePdf = async () => {
    if (!resumeId) return toast.error("Create resume first");
    try {
      const res = await generatePdf(resumeId);
      toast.success(`PDF generated. Password: ${res.data.password}`);
    } catch (error) {
      console.error(error);
      toast.error("PDF generation failed");
    }
  };

  const handleSendEmail = async () => {
    const email = prompt("Enter recipient email");
    if (!email) return;

    try {
      await sendEmailResume(resumeId, { email });
      toast.success("Resume sent via Email");
    } catch (error) {
      console.error(error);
      toast.error("Email sending failed");
    }
  };

  const handleSendWhatsApp = async () => {
    const phone = prompt("Enter WhatsApp number");
    if (!phone) return;

    try {
      await sendWhatsAppResume(resumeId, { phone });
      toast.success("Resume sent via WhatsApp");
    } catch (error) {
      console.error(error);
      toast.error("WhatsApp sharing failed");
    }
  };

  return (
    <div className="builder-page">
      <div className="builder-left">
        <PersonalInfoForm data={formData.personalInfo} updateField={updateField} />
        <EducationForm data={formData.education} updateField={updateField} />
        <ExperienceForm data={formData.experience} updateField={updateField} />
        <SkillsForm data={formData.skills} updateField={updateField} />
        <ProjectsForm data={formData.projects} updateField={updateField} />
        <CertificationsForm data={formData.certifications} updateField={updateField} />

        <AnalyticsPanel formData={formData} />
        <DuplicateSkillWarning skills={formData.skills} />
        <LengthWarning formData={formData} />
        <LastEdited lastEdited={lastEdited} />

        <div className="action-buttons">
          <button onClick={handleCreateResume}>Create Resume</button>
          <button onClick={handleUpdateResume}>Update Resume</button>

          <FeatureGuard enabled={features.download}>
            <button onClick={handleGeneratePdf}>Generate PDF</button>
          </FeatureGuard>

          <FeatureGuard enabled={features.email}>
            <button onClick={handleSendEmail}>Share via Email</button>
          </FeatureGuard>

          <FeatureGuard enabled={features.whatsapp}>
            <button onClick={handleSendWhatsApp}>Share via WhatsApp</button>
          </FeatureGuard>
        </div>
      </div>

      <div className="builder-right">
        <ResumePreview formData={formData} />
      </div>
    </div>
  );
}

export default ResumeBuilderPage;

