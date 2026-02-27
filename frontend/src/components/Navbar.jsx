import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("safezone_user"));

  const handleLogout = () => {
    localStorage.removeItem("safezone_user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">SafeZone</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}

        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && (
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;