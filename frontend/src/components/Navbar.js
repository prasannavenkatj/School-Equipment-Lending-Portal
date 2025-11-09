import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <h2 className="navbar-logo">🎓 EquipLend</h2>
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          {user && (
            <>
              <Link to="/requests">My Requests</Link>
              {user.role === "admin" && <Link to="/admin">Admin Panel</Link>}
            </>
          )}
          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>

        {user && (
          <div className="navbar-user">
            <span>
              Hi, <b>{user.name}</b> ({user.role})
            </span>
            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
