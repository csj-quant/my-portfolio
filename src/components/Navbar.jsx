import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebase";
import { signOut } from "firebase/auth";
import "../styles/navbar.css";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    signOut(auth);
    navigate("/");
  }

  return (
    <nav className="navbar">
      {/* LEFT: Permanent Logo */}
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          csj.quant
        </Link>

        {/* Navigation Links */}
        <Link to="/journey">Journey</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/technicals">Technicals</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/competitivecoding">Coding</Link>
        <Link to="/youtube">YouTube</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/logs">Logs</Link>
      </div>

      {/* RIGHT: Login / Signup / Username / Logout */}
      <div className="nav-right">
        {!user && (
          <>
            <Link to="/login" className="nav-btn">Login</Link>
            <Link to="/signup" className="nav-btn">Sign Up</Link>
          </>
        )}

        {user && (
          <>
            <span className="nav-username">@{user.username}</span>
            <button className="nav-btn logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
