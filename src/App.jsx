import AdminDashboard from "./AdminDashboard";
import StudentDashboard from "./StudentDashboard";
import "./App.css";
import Auth from "./Auth";
import { useState } from "react";

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);

  const [admin, setAdmin] = useState(null);
  const [adminToken, setAdminToken] = useState("");

  const [student, setStudent] = useState(null);
  const [studentToken, setStudentToken] = useState("");
  const [showStudentDashboard, setShowStudentDashboard] = useState(false);

  // ADMIN LOGIN

  const handleAdminLogin = (adminData, token) => {
    setAdmin(adminData);
    setAdminToken(token);
    setShowAuth(false);
    setShowAdminDashboard(true);
  };

  // STUDENT LOGIN

  const handleStudentLogin = (studentData, token) => {
    setStudent(studentData);
    setStudentToken(token);
    setShowAuth(false);
    setShowStudentDashboard(true);
  };

  // STUDENT LOGOUT

  const handleStudentLogout = () => {
    setStudent(null);
    setStudentToken("");
    setShowStudentDashboard(false);
  };
  const handleAdminLogout = () => {
    setAdmin(null);
    setAdminToken("");
    setShowAdminDashboard(false);
  };

  // ADMIN DASHBOARD

  if (showAdminDashboard) {
    return (
      <AdminDashboard
        admin={admin}
        token={adminToken}
        onLogout={handleAdminLogout}
      />
    );
  }

  // STUDENT DASHBOARD

  if (showStudentDashboard) {
    return (
      <StudentDashboard
        student={student}
        token={studentToken}
        onLogout={handleStudentLogout}
      />
    );
  }

  // AUTHENTICATION PAGE

  if (showAuth) {
    return (
      <Auth
        onBack={() => setShowAuth(false)}
        onAdminLogin={handleAdminLogin}
        onStudentLogin={handleStudentLogin}
      />
    );
  }

  // MAIN LANDING PAGE

  return (
    <div className="app">

      {/* NAVIGATION BAR */}

      <nav className="navbar">

        <h2>CampusConnect</h2>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#features">Features</a>

          <a href="#about">About</a>

          <button
            className="login-btn"
            onClick={() => setShowAuth(true)}
          >
            Login
          </button>

        </div>

      </nav>


      {/* HOME / COLLEGE HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-content">

          <h2 className="college-name">
            Mahatma Gandhi Memorial College
          </h2>

          <h1>
            Discover Events.<br />
            Connect with Campus.
          </h1>

          <p>
            Your campus, your activities, your experiences.
            Explore opportunities, participate in activities
            and make your college life memorable.
          </p>

          <button
            className="explore-btn"
            onClick={() => {
              document.getElementById("features")?.scrollIntoView({
                behavior: "smooth"
              });
            }}
          >
            Explore Features →
          </button>

        </div>

      </section>


      {/* FEATURES SECTION */}

      <section className="events" id="features">

        <h2>What We Offer</h2>

        <p className="subtitle">
          Everything you need to stay connected with your campus.
        </p>

        <div className="event-container">

          {/* FEATURE 1 */}

          <div className="event-card">

            <div className="event-image">
              🎓
            </div>

            <h3>Discover Activities</h3>

            <p>
              Explore different college activities,
              competitions and events in one place.
            </p>

          </div>


          {/* FEATURE 2 */}

          <div className="event-card">

            <div className="event-image">
              📝
            </div>

            <h3>Easy Registration</h3>

            <p>
              Register for your favourite campus
              activities quickly and easily.
            </p>

          </div>


          {/* FEATURE 3 */}

          <div className="event-card">

            <div className="event-image">
              🔔
            </div>

            <h3>Stay Updated</h3>

            <p>
              Receive notifications and stay informed
              about your event registrations.
            </p>

          </div>

        </div>

      </section>


      {/* ABOUT SECTION */}

      <footer id="about">

        <h3>About CampusConnect</h3>

        <p>
          CampusConnect is a college event management
          platform designed to connect students with
          campus activities and opportunities.
        </p>

        <p>
          Our goal is to make event discovery,
          registration and communication easier
          for every student.
        </p>

        <p>
          © 2026 CampusConnect. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;