import { useNavigate } from "react-router-dom";
import "./landing.css";

const Landing = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("safezone_user"));

  return (
    <div className="landing-wrapper">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>SafeZone Disaster Management System</h1>

          <p>
            A real-time disaster response platform that connects
            citizens, volunteers, and administrators to manage
            emergencies efficiently and save lives.
          </p>

          <div className="hero-buttons">
            {!user && (
              <>
                <button
                  className="primary-btn"
                  onClick={() => navigate("/register")}
                >
                  Get Started
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </>
            )}

            {user && (
              <button
                className="primary-btn"
                onClick={() => navigate("/dashboard")}
              >
                Go to Dashboard
              </button>
            )}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <h2>Platform Features</h2>

        <div className="features-grid">

          <div className="feature-card">
            <h3>📡 Live Disaster Alerts</h3>
            <p>
              Get real-time alerts for floods, earthquakes,
              cyclones, and other disasters.
            </p>
          </div>

          <div className="feature-card">
            <h3>🆘 Emergency Help Requests</h3>
            <p>
              Citizens can instantly raise help requests
              during emergencies.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤝 Volunteer Coordination</h3>
            <p>
              Volunteers respond quickly and assist
              affected communities.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Admin Monitoring</h3>
            <p>
              Admin dashboard to monitor disasters,
              manage users, and track requests.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <h2>Be Prepared. Stay Safe.</h2>
        <p>
          Join SafeZone today and help build a resilient community.
        </p>

        {!user && (
          <button
            className="primary-btn"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>
        )}
      </section>

    </div>
  );
};

export default Landing;