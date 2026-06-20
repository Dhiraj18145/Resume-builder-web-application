import { useEffect, useState } from "react";
import { getAllResumes, deleteResume, downloadResume } from "../api/resumeApi";
import toast from "react-hot-toast";

function AdminDashboard() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      setLoading(true);

      const res = await getAllResumes();

      const resumeList =
        res.data?.resumes ||
        res.data?.data ||
        res.data ||
        [];

      setResumes(Array.isArray(resumeList) ? resumeList : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load resumes");
      setResumes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteResume(id);

      toast.success("Resume deleted successfully");

      setResumes((prev) => prev.filter((resume) => resume._id !== id));
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete resume");
    }
  };

  const handleDownload = async (id, name = "resume") => {
    try {
      const response = await downloadResume(id);

      const blob = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${name.replace(/\s+/g, "_")}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success("Resume downloaded");
    } catch (error) {
      console.error(error);
      toast.error("Failed to download PDF");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage all submitted resumes</p>
      </div>

      {loading ? (
        <div className="loading-box">
          <h3>Loading resumes...</h3>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Resume ID</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {resumes.length > 0 ? (
                resumes.map((resume, index) => (
                  <tr key={resume._id}>
                    <td>{index + 1}</td>

                    <td>
                      {resume.personalInfo?.fullName || "N/A"}
                    </td>

                    <td>
                      {resume.personalInfo?.email || "N/A"}
                    </td>

                    <td>{resume.resumeId || resume._id}</td>

                    <td className="action-buttons">
                      <button
                        className="download-btn"
                        onClick={() =>
                          handleDownload(
                            resume._id,
                            resume.personalInfo?.fullName || "resume"
                          )
                        }
                      >
                        Download
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(resume._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    No resumes found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
