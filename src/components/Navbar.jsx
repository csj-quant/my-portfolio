import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebase";
import { signOut } from "firebase/auth";
import "../styles/navbar.css";
import { useState } from "react";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    signOut(auth);
    navigate("/");
    setMenuOpen(false);
  }

  return (
    <>
      <nav className="navbar">

        {/* LEFT MAIN LOGO */}
        <div className="nav-logo-area">
          <Link to="/" className="nav-logo">csj.quant</Link>
        </div>

        {/* DESKTOP NAV LINKS */}
        <div className="nav-left desktop-only">
          <Link to="/journey">Journey</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/technicals">Technicals</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/competitivecoding">Coding</Link>
          <Link to="/youtube">YouTube</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/logs">Logs</Link>
        </div>

        {/* RIGHT SIDE (DESKTOP) */}
        <div className="nav-right desktop-only">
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

        {/* MOBILE HAMBURGER BUTTON */}
        <div className="hamburger mobile-only" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
          <div className={`bar ${menuOpen ? "open" : ""}`}></div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div className="mobile-menu">

          <div className="mobile-links">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/journey" onClick={() => setMenuOpen(false)}>Journey</Link>
            <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
            <Link to="/technicals" onClick={() => setMenuOpen(false)}>Technicals</Link>
            <Link to="/experience" onClick={() => setMenuOpen(false)}>Experience</Link>
            <Link to="/competitivecoding" onClick={() => setMenuOpen(false)}>Coding</Link>
            <Link to="/youtube" onClick={() => setMenuOpen(false)}>YouTube</Link>
            <Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
            <Link to="/logs" onClick={() => setMenuOpen(false)}>Logs</Link>

            <div className="mobile-divider"></div>

            {!user && (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
              </>
            )}

            {user && (
              <>
                <span className="mobile-username">@{user.username}</span>
                <button className="mobile-logout" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
