import Navbar from "../components/navbar.jsx";
import AlertModal from "../components/AlertModal.jsx";
import "../styles/home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../LanguageContext";

export default function Home() {
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const session = JSON.parse(localStorage.getItem("meditrack-session") || "null");

  const handleBooking = () => {
    if (session) {
      navigate("/book-appointment");
    } else {
      navigate("/auth");
    }
  };

  return (
    <div className="home-container">
      {showAlert && <AlertModal onClose={() => setShowAlert(false)} />}
      <Navbar />

      <div className="home-content">
        <div className="home-hero">
          <h1>{t.heroTitle}</h1>
          <p className="home-sub">{t.heroSub}</p>
          <div className="home-actions">
            <button className="btn primary" onClick={() => navigate("/medication")}>
              {t.checkMedication}
            </button>
            <button className="btn outline" onClick={handleBooking}>
              {t.bookAppointment}
            </button>
          </div>
        </div>

        <div className="home-cards">
          <div className="home-card">
            <div className="home-card-img-wrapper">
              <img src="/images/check-availability.jpg" alt="Check Availability" className="home-card-img" />
            </div>
            <h4>{t.checkAvailability}</h4>
            <p>{t.checkAvailabilitySub}</p>
          </div>
          <div className="home-card">
            <div className="home-card-img-wrapper">
              <img src="/images/book-appointment.webp" alt="Book Appointments" className="home-card-img" />
            </div>
            <h4>{t.bookAppointments}</h4>
            <p>{t.bookAppointmentsSub}</p>
          </div>
          <div className="home-card">
            <div className="home-card-img-wrapper">
              <img src="/images/get-alerts.jpg" alt="Get Alerts" className="home-card-img" />
            </div>
            <h4>{t.getAlerts}</h4>
            <p>{t.getAlertsSub}</p>
          </div>
        </div>

        <div className="features">
          <div className="Alerts">
            <h3>{t.getAlertsCard}</h3>
            <p className="alerts-sub">{t.getAlertsCardSub}</p>
            <button className="btn primary" onClick={() => setShowAlert(true)}>
              {t.setAlert}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}