
import { useNavigate } from "react-router-dom";
import "./../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const stats = [
    { title: "Total Jobs", value: "12", icon: "💼" },
    { title: "Total Candidates", value: "148", icon: "👥" },
    { title: "Shortlisted", value: "32", icon: "⭐" },
    { title: "Interviews", value: "18", icon: "📅" },
  ];

  const menuItems = [
    { name: "Dashboard", icon: "📊", path: "/dashboard" },
    { name: "Create Job", icon: "➕", path: "/create-job" },
    { name: "Job List", icon: "💼", path: "/jobs" },
    { name: "Candidates", icon: "👥", path: "/candidates" },
    { name: "Resume Analysis", icon: "🤖", path: "/resume-analysis" },
    { name: "Interviews", icon: "📅", path: "/interviews" },
    { name: "Reports", icon: "📈", path: "/reports" },
  ];

  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <div className="sidebar-brand">
          <span>AI</span>
          <h2>RecruitAI</h2>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                item.name === "Dashboard"
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => {
                if (item.path !== "/dashboard") {
                  alert("This module will be available in the next step!");
                }
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your recruitment workspace.</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <strong>{user.name || "User"}</strong>
              <small>{user.role || "Member"}</small>
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Hello, {user.name || "User"}! 👋</h2>
            <p>
              Here's an overview of your recruitment activities.
            </p>
          </div>
          <span className="welcome-icon">🤖</span>
        </section>

        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <div className="stat-icon">{stat.icon}</div>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </section>

        <section className="dashboard-bottom">
          <div className="activity-card">
            <h2>Recent Activity</h2>

            <div className="activity-item">
              <span>👤</span>
              <div>
                <strong>Candidate Management</strong>
                <p>Manage candidate profiles and applications.</p>
              </div>
            </div>

            <div className="activity-item">
              <span>💼</span>
              <div>
                <strong>Job Management</strong>
                <p>Create and manage recruitment openings.</p>
              </div>
            </div>

            <div className="activity-item">
              <span>🤖</span>
              <div>
                <strong>AI Resume Screening</strong>
                <p>Analyze resumes against job requirements.</p>
              </div>
            </div>
          </div>

          <div className="quick-card">
            <h2>Quick Overview</h2>
            <p>Your recruitment management system is ready.</p>

            <div className="ai-label">
              🤖 AI Recruitment Assistant
            </div>

            <p className="quick-description">
              Use the navigation menu to manage jobs, candidates,
              interviews and recruitment reports.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
