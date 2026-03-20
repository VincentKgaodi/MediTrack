import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/navbar.jsx";
import { useLanguage } from "../LanguageContext";
import "../styles/appointment.css";

const clinics = [
  { id: 1, name: "Gaborone Clinic", location: "Gaborone Central" },
  { id: 2, name: "Broadhurst Clinic", location: "Broadhurst" },
  { id: 3, name: "Block 8 Clinic", location: "Block 8" },
  { id: 4, name: "Central Clinic", location: "Gaborone Central" },
  { id: 5, name: "Princess Marina Hospital", location: "Gaborone" },
  { id: 6, name: "Scottish Livingstone Hospital", location: "Molepolole" },
];

const reasons = [
  "General Checkup",
  "Medication Collection",
  "Follow-up Consultation",
  "Chronic Disease Management",
  "Vaccination",
  "Other",
];

const getAvailableDays = () => {
  const days = [];
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 14);
  const cursor = new Date(today);
  cursor.setDate(cursor.getDate() + 1);
  while (cursor <= maxDate) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
};

const formatDate = (date) =>
  date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const availableDays = getAvailableDays();

export default function BookAppointment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const session = JSON.parse(localStorage.getItem("meditrack-session") || "null");
  const prefilled = location.state || {};

  const [form, setForm] = useState({
    clinic: prefilled.prefilledClinic || "",
    reason: prefilled.prefilledReason || "",
    date: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!session) { navigate("/auth"); return null; }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.clinic || !form.reason || !form.date) { setError("Please fill in all required fields."); return; }
    setError("");
    const appointments = JSON.parse(localStorage.getItem("meditrack-appointments") || "[]");
    appointments.push({
      id: Date.now(), ...form,
      patientName: session.fullName,
      patientEmail: session.email,
      patientPhone: session.phone,
      status: "Pending",
      bookedAt: new Date().toLocaleString(),
    });
    localStorage.setItem("meditrack-appointments", JSON.stringify(appointments));
    setSubmitted(true);
  };

  return (
    <div className="appointment-page">
      <Navbar />
      <div className="appointment-content">
        {!submitted ? (
          <div className="appointment-card">
            <div className="appt-header">
              <h2>{t.bookApptTitle}</h2>
              <p>Hello, <strong>{session.fullName}</strong>. {t.bookApptSub}</p>
              {prefilled.prefilledClinic && (
                <p className="prefill-notice">{t.bookingFor} <strong>{prefilled.prefilledClinic}</strong></p>
              )}
            </div>

            {error && <p className="appt-error">{error}</p>}

            <div className="appt-form">
              <div className="form-group">
                <label>{t.selectClinicLabel}</label>
                <select name="clinic" value={form.clinic} onChange={handleChange}>
                  <option value="">{t.chooseClinic}</option>
                  {clinics.map((c) => (
                    <option key={c.id} value={c.name}>{c.name} — {c.location}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>{t.reasonLabel}</label>
                <select name="reason" value={form.reason} onChange={handleChange}>
                  <option value="">{t.chooseReason}</option>
                  {reasons.map((r, i) => <option key={i} value={r}>{r}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>{t.selectDay}</label>
                <select name="date" value={form.date} onChange={handleChange}>
                  <option value="">{t.chooseDay}</option>
                  {availableDays.map((day, i) => (
                    <option key={i} value={formatDate(day)}>{formatDate(day)}</option>
                  ))}
                </select>
                <span className="field-hint">{t.weekdayHint}</span>
              </div>

              <div className="form-group">
                <label>{t.additionalNotes} <span className="optional">{t.optional}</span></label>
                <textarea name="notes" placeholder={t.notesPlaceholder} value={form.notes} onChange={handleChange} rows={3} />
              </div>

              <button className="appt-submit-btn" onClick={handleSubmit}>{t.confirmAppointment}</button>
            </div>
          </div>
        ) : (
          <div className="appointment-card appt-success">
            <div className="success-icon">&#10003;</div>
            <h2>{t.appointmentBooked}</h2>
            <p>{t.appointmentAt} <strong>{form.clinic}</strong> {t.submitted}</p>
            <div className="appt-summary">
              <div className="summary-row"><span>{t.day}</span><strong>{form.date}</strong></div>
              <div className="summary-row"><span>{t.time}</span><strong style={{ color: "#ea580c" }}>{t.timeConfirmed}</strong></div>
              <div className="summary-row"><span>{t.reason}</span><strong>{form.reason}</strong></div>
              <div className="summary-row"><span>{t.status}</span><strong className="status-pending">{t.pendingConfirmation}</strong></div>
            </div>
            <div className="appt-success-actions">
              <button className="appt-submit-btn" onClick={() => navigate("/dashboard")}>{t.viewMyAppointments}</button>
              <button className="appt-outline-btn" onClick={() => navigate("/")}>{t.backToHome}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}