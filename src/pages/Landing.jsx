import "../styles/landing.css"; // make sure this file exists
import profilePic from "../assets/profile.jpg";

export default function Landing() {
  return (
    <div className="landing-container">
      
      {/* LEFT SIDE — TEXT SECTION */}
      <div className="landing-left">
        <h3 className="hello">
          Hello Mate <span className="wave">👋</span>
        </h3>

        <h1 className="landing-title">
          I'm <span>Chinmay Joshi</span>
        </h1>

        <h2 className="landing-subtitle">
          C++ Quantitative Developer & Software Engineer
        </h2>

        <p className="landing-description">
          Based in Singapore, specialising in ultra low-latency systems and 
          high-frequency trading (HFT) infrastructure. SMU MQF candidate 
          with deep interest in C++, markets, and quantitative systems.
        </p>

        <div className="landing-buttons">
          <a href="/resume.pdf" className="landing-btn primary">Download CV</a>
          <a href="https://github.com" target="_blank" className="landing-btn">
            GitHub
          </a>
          <a href="https://youtube.com" target="_blank" className="landing-btn">
            YouTube
          </a>
        </div>
      </div>

      {/* RIGHT SIDE — IMAGE + FLOATING ICONS */}
      <div className="landing-right">
        <div className="photo-wrapper">
          <img src={profilePic} alt="chinmay" className="hero-photo" />

          {/* Floating Icons */}
          <span className="float-icon icon-1">⚡</span>
          <span className="float-icon icon-2">📈</span>
          <span className="float-icon icon-3">💻</span>
          <span className="float-icon icon-4">🧠</span>
        </div>
      </div>
    </div>
  );
}
