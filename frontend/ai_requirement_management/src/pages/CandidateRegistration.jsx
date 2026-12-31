
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/CandidateRegistration.css";

function CandidateRegistration() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualification: "",
    skills: "",
    experience: "Fresher",
    appliedJob: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login first!");
      }

      const response = await fetch(
        "https://ai-recruitment-management-3.onrender.com/api/candidates/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setSuccess("Candidate registered successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        qualification: "",
        skills: "",
        experience: "Fresher",
        appliedJob: "",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="candidate-container">
      <div className="candidate-card">

        <div className="candidate-header">
          <div className="candidate-logo">AI</div>
          <h1>Candidate Registration</h1>
          <p>Enter your professional details below</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="candidate-form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="candidate-form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="candidate-form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="candidate-form-group">
            <label>Qualification *</label>
            <select
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              required
            >
              <option value="">Select Qualification</option>
              <option value="10th">10th</option>
              <option value="12th">12th</option>
              <option value="Diploma">Diploma</option>
              <option value="UG">Undergraduate</option>
              <option value="PG">Postgraduate</option>
              <option value="PhD">PhD</option>
            </select>
          </div>

          <div className="candidate-form-group">
            <label>Skills *</label>
            <input
              type="text"
              name="skills"
              placeholder="Example: React, Node.js, Python"
              value={formData.skills}
              onChange={handleChange}
              required
            />
            <small>Separate multiple skills using commas.</small>
          </div>

          <div className="candidate-form-group">
            <label>Experience</label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            >
              <option value="Fresher">Fresher</option>
              <option value="0-1 Years">0-1 Years</option>
              <option value="1-3 Years">1-3 Years</option>
              <option value="3-5 Years">3-5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>
          </div>

          <div className="candidate-form-group">
            <label>Applied Job *</label>
            <input
              type="text"
              name="appliedJob"
              placeholder="Enter the job role"
              value={formData.appliedJob}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="candidate-error">{error}</p>}
          {success && <p className="candidate-success">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Registration"}
          </button>

        </form>

        <div className="candidate-footer">
          <Link to="/dashboard">Back to Dashboard</Link>
        </div>

      </div>
    </div>
  );
}

export default CandidateRegistration;
