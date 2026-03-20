import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar.jsx";
import { useLanguage } from "../LanguageContext";
import "../styles/appointment.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const session = JSON.parse(localStorage.getItem("meditrack-session") || "null");
  const appointments = JSON.parse(localStorage.getItem("meditrack-appointments") || "[]");

  if (!session) { navigate("/auth"); return null; }

  const myAppointments = appointments.filter((a) => a.patientEmail === session.email);

  const getStatusStyle = (status) => {
    if (status === "Confirmed") return "status-confirmed";
    if (status === "Cancelled") return "status-cancelled";
    return "status-pending";
  };

  const getStatusLabel = (status) => {
    if (status === "Confirmed") return t.confirmed;
    if (status === "Cancelled") return t.cancelled;
    return t.pending;
  };

  return (
    <div className="appointment-page">
      <Navbar />
      <div className="appointment-content">
        <div className="dashboard-header">
          <h2>{t.myApptTitle}</h2>
          <p>{t.welcomeUser}, <strong>{session.fullName}</strong>. {t.upcomingVisits}</p>
          <button className="appt-submit-btn" style={{ width: "fit-content" }} onClick={() => navigate("/book-appointment")}>
            {t.bookNew}
          </button>
        </div>

        {myAppointments.length === 0 ? (
          <div className="no-appointments">
            <p>{t.noAppointments}</p>
            <button className="appt-outline-btn" style={{ width: "fit-content" }} onClick={() => navigate("/book-appointment")}>
              {t.bookFirst}
            </button>
          </div>
        ) : (
          <div className="appointments-list">
            {myAppointments.map((appt) => (
              <div key={appt.id} className="appt-item">
                <div className="appt-item-left">
                  <h4>{appt.clinic}</h4>
                  <p>{appt.reason}</p>
                  <p className="appt-meta">{appt.date}</p>
                  {appt.notes && <p className="appt-notes">"{appt.notes}"</p>}
                </div>
                <div className="appt-item-right">
                  <span className={`appt-status ${getStatusStyle(appt.status)}`}>
                    {getStatusLabel(appt.status)}
                  </span>
                  <p className="appt-booked-at">{t.booked} {appt.bookedAt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}