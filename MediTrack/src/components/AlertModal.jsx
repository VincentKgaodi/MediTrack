import { useState } from "react";
import { useLanguage } from "../LanguageContext";

export default function AlertModal({ onClose }) {
  const [medication, setMedication] = useState("");
  const [saved, setSaved] = useState(false);
  const { t } = useLanguage();

  const requestAndSave = async () => {
    if (!medication.trim()) return;
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const existing = JSON.parse(localStorage.getItem("med-alerts") || "[]");
      if (!existing.includes(medication.trim().toLowerCase())) {
        existing.push(medication.trim().toLowerCase());
        localStorage.setItem("med-alerts", JSON.stringify(existing));
      }
      setSaved(true);
      new Notification(t.alertSaved, {
        body: `${t.alertConfirm} ${medication} ${t.alertConfirm2}`,
        icon: "/favicon.ico",
      });
    } else {
      alert("Please allow notifications in your browser to use this feature.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {!saved ? (
          <>
            <h3>{t.setMedAlert}</h3>
            <p>{t.alertDesc}</p>
            <input
              type="text"
              placeholder={t.medNamePlaceholder}
              value={medication}
              onChange={(e) => setMedication(e.target.value)}
              className="modal-input"
            />
            <div className="modal-actions">
              <button className="btn outline" onClick={onClose}>{t.cancel}</button>
              <button className="btn primary" onClick={requestAndSave}>{t.confirmAlert}</button>
            </div>
          </>
        ) : (
          <>
            <div className="alert-success-icon">&#10003;</div>
            <h3>{t.alertSaved}</h3>
            <p>{t.alertConfirm} <strong>{medication}</strong> {t.alertConfirm2}</p>
            <button className="btn primary" onClick={onClose}>{t.done}</button>
          </>
        )}
      </div>
    </div>
  );
}