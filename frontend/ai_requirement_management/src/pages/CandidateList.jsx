
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/CandidateList.css";

function CandidateList() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://ai-recruitment-management-3.onrender.com/api/candidates",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch candidates");
      }

      setCandidates(data.candidates || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="candidate-list-loading">Loading candidates...</div>;
  }

  return (
    <div className="candidate-list-container">

      <div className="candidate-list-header">
        <div>
          <h1>Candidate Management</h1>
          <p>View all registered candidates</p>
        </div>

        <Link to="/candidate-registration" className="add-candidate-btn">
          + Add Candidate
        </Link>
      </div>

      <div className="candidate-list-stats">
        <div className="candidate-stat-card">
          <h3>Total Candidates</h3>
          <h2>{candidates.length}</h2>
        </div>

        <div className="candidate-stat-card">
          <h3>Applied</h3>
          <h2>
            {candidates.filter((c) => c.status === "Applied").length}
          </h2>
        </div>

        <div className="candidate-stat-card">
          <h3>Shortlisted</h3>
          <h2>
            {candidates.filter((c) => c.status === "Shortlisted").length}
          </h2>
        </div>
      </div>

      {error && <p className="candidate-list-error">{error}</p>}

      <div className="candidate-table-card">
        <h2>Registered Candidates</h2>

        {candidates.length === 0 ? (
          <p className="no-candidates">
            No candidates found.
          </p>
        ) : (
          <div className="candidate-table-wrapper">
            <table className="candidate-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Qualification</th>
                  <th>Skills</th>
                  <th>Experience</th>
                  <th>Applied Job</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {candidates.map((candidate) => (
                  <tr key={candidate._id}>
                    <td>{candidate.fullName}</td>
                    <td>{candidate.email}</td>
                    <td>{candidate.phone}</td>
                    <td>{candidate.qualification}</td>
                    <td>
                      {Array.isArray(candidate.skills)
                        ? candidate.skills.join(", ")
                        : candidate.skills}
                    </td>
                    <td>{candidate.experience}</td>
                    <td>{candidate.appliedJob}</td>
                    <td>
                      <span
                        className={`status-badge ${candidate.status?.toLowerCase()}`}
                      >
                        {candidate.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Link to="/dashboard" className="back-dashboard">
        ← Back to Dashboard
      </Link>

    </div>
  );
}

export default CandidateList;
