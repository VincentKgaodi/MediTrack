import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../LanguageContext";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, switchLanguage, t } = useLanguage();

  const session = JSON.parse(
    localStorage.getItem("meditrack-session") || "null"
  );

  const handleBooking = () => {
    setMenuOpen(false);
    if (session) {
      navigate("/book-appointment");
    } else {
      navigate("/auth");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("meditrack-session");
    setMenuOpen(false);
    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  const languages = [
    { code: "en", label: "EN" },
    { code: "tn", label: "TN" },
    { code: "kck", label: "IK" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => navigate("/")}>
        Medi-Track
      </div>

      <div className="nav-links">
        <span className={isActive("/")} onClick={() => navigate("/")}>
          {t.home}
        </span>
        <span className={isActive("/medication")} onClick={() => navigate("/medication")}>
          {t.medication}
        </span>
        {session && (
          <span className={isActive("/dashboard")} onClick={() => navigate("/dashboard")}>
            {t.myAppointments}
          </span>
        )}
        {session ? (
          <button className="nav-logout-btn" onClick={handleLogout}>
            {t.logout}
          </button>
        ) : (
          <button className="nav-book-btn" onClick={handleBooking}>
            {t.bookAppointment}
          </button>
        )}

        {/* LANGUAGE SWITCHER */}
        <div className="lang-switcher">
          {languages.map((lang) => (
            <button
              key={lang.code}
              className={`lang-btn ${language === lang.code ? "active" : ""}`}
              onClick={() => switchLanguage(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* HAMBURGER */}
      <button
        className="hamburger-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`ham-line ${menuOpen ? "open" : ""}`} />
        <span className={`ham-line ${menuOpen ? "open" : ""}`} />
        <span className={`ham-line ${menuOpen ? "open" : ""}`} />
      </button>

      {menuOpen && (
        <div className="mobile-menu">
          <span className={isActive("/")} onClick={() => { navigate("/"); setMenuOpen(false); }}>
            {t.home}
          </span>
          <span className={isActive("/medication")} onClick={() => { navigate("/medication"); setMenuOpen(false); }}>
            {t.medication}
          </span>
          {session && (
            <span className={isActive("/dashboard")} onClick={() => { navigate("/dashboard"); setMenuOpen(false); }}>
              {t.myAppointments}
            </span>
          )}
          {session ? (
            <button className="nav-logout-btn" onClick={handleLogout}>{t.logout}</button>
          ) : (
            <button className="nav-book-btn" onClick={handleBooking}>{t.bookAppointment}</button>
          )}
          <div className="lang-switcher">
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`lang-btn ${language === lang.code ? "active" : ""}`}
                onClick={() => switchLanguage(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}