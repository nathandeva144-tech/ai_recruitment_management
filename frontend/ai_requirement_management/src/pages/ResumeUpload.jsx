
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/ResumeUpload.css";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setError("");
    setSuccess("");
    setResumeUrl("");

    if (!selectedFile) {
      setFile(null);
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please select a PDF, DOC or DOCX file.");
      setFile(null);
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be below 5 MB.");
      setFile(null);
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select your resume first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login first.");
      }

      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch(
        "http://localhost:5000/api/candidates/upload-resume",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume upload failed.");
      }

      setSuccess(data.message);
      setResumeUrl(data.resumeUrl);
      setFile(null);
      e.target.reset();

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-container">
      <div className="resume-card">

        <div className="resume-header">
          <div className="resume-logo">AI</div>
          <h1>Resume Upload</h1>
          <p>Upload your latest professional resume</p>
        </div>

        <form onSubmit={handleUpload}>
          <div className="resume-upload-area">
            <div className="resume-icon">📄</div>

            <h3>Select Your Resume</h3>

            <p>Supported formats: PDF, DOC, DOCX</p>
            <p>Maximum file size: 5 MB</p>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            {file && (
              <div className="selected-file">
                <strong>Selected:</strong> {file.name}
              </div>
            )}
          </div>

          {error && <p className="resume-error">{error}</p>}
          {success && <p className="resume-success">{success}</p>}

          <button type="submit" disabled={loading || !file}>
            {loading ? "Uploading..." : "Upload Resume"}
          </button>

          {resumeUrl && (
            <a
              className="resume-view-link"
              href={`http://localhost:5000${resumeUrl}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Uploaded Resume
            </a>
          )}
        </form>

        <div className="resume-footer">
          <Link to="/dashboard">Back to Dashboard</Link>
        </div>

      </div>
    </div>
  );
}

export default ResumeUpload;
