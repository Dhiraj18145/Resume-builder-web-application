import { useParams } from "react-router-dom";

function ShareResumePage() {
  const { resumeId } = useParams();

  return (
    <div className="page">
      <h2>Share Resume</h2>
      <p>Resume ID: {resumeId}</p>
    </div>
  );
}

export default ShareResumePage;