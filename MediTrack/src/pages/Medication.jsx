import Navbar from "../components/navbar.jsx";
import "../styles/home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../LanguageContext";

const medications = [
  { name: "Paracetamol", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Broadhurst Clinic", status: "Limited", distance: "3 km" }, { name: "Block 8 Clinic", status: "Available", distance: "5 km" }] },
  { name: "Amoxicillin", hospitals: [{ name: "Broadhurst Clinic", status: "Out of Stock", distance: "3 km" }, { name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Princess Marina Hospital", status: "Available", distance: "2 km" }] },
  { name: "Insulin", hospitals: [{ name: "Central Clinic", status: "Available", distance: "5 km" }, { name: "Scottish Livingstone Hospital", status: "Out of Stock", distance: "8 km" }] },
  { name: "Metformin", hospitals: [{ name: "Gaborone Clinic", status: "Out of Stock", distance: "1.2 km" }, { name: "Broadhurst Clinic", status: "Available", distance: "3 km" }, { name: "Block 8 Clinic", status: "Available Friday", distance: "5 km" }] },
  { name: "Amlodipine", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }] },
  { name: "Atenolol", hospitals: [{ name: "Broadhurst Clinic", status: "Available", distance: "3 km" }, { name: "Central Clinic", status: "Out of Stock", distance: "5 km" }] },
  { name: "Lisinopril", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Block 8 Clinic", status: "Limited", distance: "5 km" }] },
  { name: "Hydrochlorothiazide", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Broadhurst Clinic", status: "Available", distance: "3 km" }] },
  { name: "Omeprazole", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Scottish Livingstone Hospital", status: "Limited", distance: "8 km" }] },
  { name: "Ciprofloxacin", hospitals: [{ name: "Princess Marina Hospital", status: "Out of Stock", distance: "2 km" }, { name: "Broadhurst Clinic", status: "Available", distance: "3 km" }] },
  { name: "Doxycycline", hospitals: [{ name: "Central Clinic", status: "Available", distance: "5 km" }, { name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }] },
  { name: "Azithromycin", hospitals: [{ name: "Block 8 Clinic", status: "Available", distance: "5 km" }, { name: "Princess Marina Hospital", status: "Out of Stock", distance: "2 km" }] },
  { name: "Cotrimoxazole", hospitals: [{ name: "Broadhurst Clinic", status: "Available", distance: "3 km" }, { name: "Central Clinic", status: "Available", distance: "5 km" }] },
  { name: "Fluconazole", hospitals: [{ name: "Gaborone Clinic", status: "Out of Stock", distance: "1.2 km" }, { name: "Scottish Livingstone Hospital", status: "Available", distance: "8 km" }] },
  { name: "Metronidazole", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Block 8 Clinic", status: "Limited", distance: "5 km" }] },
  { name: "Ibuprofen", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Broadhurst Clinic", status: "Available", distance: "3 km" }, { name: "Central Clinic", status: "Available", distance: "5 km" }] },
  { name: "Diclofenac", hospitals: [{ name: "Block 8 Clinic", status: "Available", distance: "5 km" }, { name: "Princess Marina Hospital", status: "Out of Stock", distance: "2 km" }] },
  { name: "Tramadol", hospitals: [{ name: "Scottish Livingstone Hospital", status: "Available", distance: "8 km" }, { name: "Princess Marina Hospital", status: "Limited", distance: "2 km" }] },
  { name: "Morphine", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Scottish Livingstone Hospital", status: "Available", distance: "8 km" }] },
  { name: "Prednisolone", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Central Clinic", status: "Out of Stock", distance: "5 km" }] },
  { name: "Hydrocortisone", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Broadhurst Clinic", status: "Available", distance: "3 km" }] },
  { name: "Salbutamol", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Block 8 Clinic", status: "Available", distance: "5 km" }, { name: "Scottish Livingstone Hospital", status: "Out of Stock", distance: "8 km" }] },
  { name: "Aspirin", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Block 8 Clinic", status: "Available", distance: "5 km" }, { name: "Broadhurst Clinic", status: "Available", distance: "3 km" }] },
  { name: "Warfarin", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Scottish Livingstone Hospital", status: "Limited", distance: "8 km" }] },
  { name: "Furosemide", hospitals: [{ name: "Princess Marina Hospital", status: "Available", distance: "2 km" }, { name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }] },
  { name: "Tenofovir", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Block 8 Clinic", status: "Available", distance: "5 km" }] },
  { name: "Efavirenz", hospitals: [{ name: "Broadhurst Clinic", status: "Available", distance: "3 km" }, { name: "Central Clinic", status: "Available", distance: "5 km" }] },
  { name: "Isoniazid", hospitals: [{ name: "Scottish Livingstone Hospital", status: "Available", distance: "8 km" }, { name: "Block 8 Clinic", status: "Available", distance: "5 km" }] },
  { name: "Folic Acid", hospitals: [{ name: "Gaborone Clinic", status: "Available", distance: "1.2 km" }, { name: "Central Clinic", status: "Available", distance: "5 km" }] },
  { name: "Acyclovir", hospitals: [{ name: "Scottish Livingstone Hospital", status: "Available", distance: "8 km" }, { name: "Princess Marina Hospital", status: "Out of Stock", distance: "2 km" }] },
];

const allClinics = [...new Set(medications.flatMap((m) => m.hospitals.map((h) => h.name)))].sort();

const nearbyPharmacies = {
  "Gaborone Clinic": [
    { name: "Clicks Pharmacy Game City", area: "Game City, Gaborone" },
    { name: "Dis-Chem Gaborone", area: "Main Mall, Gaborone" },
    { name: "Alpha Pharm Gaborone", area: "Kgale Hill, Gaborone" },
  ],
  "Broadhurst Clinic": [
    { name: "Medirite Broadhurst", area: "Broadhurst Mall" },
    { name: "Clicks Broadhurst", area: "Broadhurst, Gaborone" },
    { name: "Pick n Pay Pharmacy", area: "Masa Centre, Gaborone" },
  ],
  "Block 8 Clinic": [
    { name: "Clicks Block 8", area: "Block 8, Gaborone" },
    { name: "Roche Pharmacy", area: "Block 7, Gaborone" },
    { name: "Alpha Pharm Block 8", area: "Block 8, Gaborone" },
  ],
  "Princess Marina Hospital": [
    { name: "Dis-Chem Main Mall", area: "Main Mall, Gaborone" },
    { name: "Clicks Pharmacy CBD", area: "CBD, Gaborone" },
    { name: "Medirite Marina", area: "Near Princess Marina" },
  ],
  "Central Clinic": [
    { name: "Clicks CBD", area: "CBD, Gaborone" },
    { name: "Alpha Pharm Central", area: "Gaborone Central" },
    { name: "Dis-Chem Gaborone", area: "Main Mall, Gaborone" },
  ],
  "Scottish Livingstone Hospital": [
    { name: "Clicks Molepolole", area: "Molepolole Town" },
    { name: "Alpha Pharm Molepolole", area: "Molepolole" },
    { name: "Medirite Molepolole", area: "Molepolole" },
  ],
};

export default function Medication() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [clinicFilter, setClinicFilter] = useState("");
  const [pharmacyModal, setPharmacyModal] = useState(null);

  const session = JSON.parse(localStorage.getItem("meditrack-session") || "null");

  const filteredMeds = medications.filter((med) => {
    const nameMatch = med.name.toLowerCase() === search.toLowerCase();
    const clinicMatch = clinicFilter
      ? med.hospitals.some((h) => h.name === clinicFilter)
      : true;
    return (search ? nameMatch : false) || (clinicFilter && clinicMatch && !search);
  });

  const getStatusLabel = (status) => {
    if (status === "Available") return t.available;
    if (status === "Out of Stock") return t.outOfStock;
    if (status === "Limited") return t.limited;
    return status;
  };

  const getStatusStyle = (status) => {
    if (status === "Available") return { color: "#16a34a" };
    if (status === "Out of Stock") return { color: "#dc2626" };
    return { color: "#ea580c" };
  };

  const handleReserve = (medName, hospName) => {
    if (!session) {
      navigate("/auth");
      return;
    }
    navigate("/book-appointment", {
      state: {
        prefilledClinic: hospName,
        prefilledReason: `Medication Collection - ${medName}`,
      },
    });
  };

  const openGoogleMaps = (pharmacyName, area) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const query = encodeURIComponent(`${pharmacyName} ${area}`);
          window.open(`https://www.google.com/maps/search/${query}/@${latitude},${longitude},14z`, "_blank");
        },
        () => {
          const query = encodeURIComponent(`${pharmacyName} ${area}`);
          window.open(`https://www.google.com/maps/search/${query}`, "_blank");
        }
      );
    } else {
      const query = encodeURIComponent(`${pharmacyName} ${area}`);
      window.open(`https://www.google.com/maps/search/${query}`, "_blank");
    }
  };

  const showResults = search || clinicFilter;

  return (
    <div className="home-container">
      <Navbar />

      {pharmacyModal && (
        <div className="modal-overlay" onClick={() => setPharmacyModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{t.nearbyPharmacies}</h3>
            <p style={{ fontSize: "13px", color: "#6b7280" }}>
              {t.pharmaciesNear} <strong>{pharmacyModal}</strong>
            </p>
            <div className="pharmacy-list">
              {(nearbyPharmacies[pharmacyModal] || []).map((p, i) => (
                <div key={i} className="pharmacy-list-item">
                  <div>
                    <p className="pharmacy-list-name">{p.name}</p>
                    <p className="pharmacy-list-area">{p.area}</p>
                  </div>
                  <button className="maps-btn" onClick={() => openGoogleMaps(p.name, p.area)}>
                    {t.openMaps}
                  </button>
                </div>
              ))}
            </div>
            <button
              className="btn outline"
              style={{ width: "100%", marginTop: "8px" }}
              onClick={() => setPharmacyModal(null)}
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      <div className="medication-page-content">
        <div className="medication-page-header">
          <h2>{t.checkMedTitle}</h2>
          <p>{t.checkMedSub}</p>
        </div>

        <div className="medication-search">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setClinicFilter(""); }}
          />
          <button className="search-btn">&#128269;</button>
        </div>
        <p className="search-hint">{t.searchHint}</p>

        <div className="clinic-filter-section">
          <p className="clinic-filter-label">{t.orSearchByClinic}</p>
          <select
            className="clinic-filter-select"
            value={clinicFilter}
            onChange={(e) => { setClinicFilter(e.target.value); setSearch(""); }}
          >
            <option value="">{t.selectClinic}</option>
            {allClinics.map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {showResults && filteredMeds.length === 0 && (
          <p className="no-result-msg">{t.noResults}</p>
        )}

        {showResults && filteredMeds.length > 0 && (
          <div className="medication-results">
            {filteredMeds.map((med, i) => {
              const hospitals = clinicFilter
                ? med.hospitals.filter((h) => h.name === clinicFilter)
                : med.hospitals;

              return (
                <div key={i} className="med-card">
                  <div className="med-card-header">{med.name} — {t.checkAvailability}</div>
                  {hospitals.map((hosp, j) => (
                    <div key={j}>
                      <div className="med-row">
                        <span className="hospital-name">{hosp.name}</span>
                        <span style={getStatusStyle(hosp.status)}>
                          {getStatusLabel(hosp.status)}
                        </span>
                        <span className="distance">· {hosp.distance}</span>
                        {hosp.status === "Available" && (
                          <button className="action-btn" onClick={() => handleReserve(med.name, hosp.name)}>
                            {t.reserve}
                          </button>
                        )}
                        {hosp.status === "Limited" && (
                          <button className="action-btn" style={{ background: "#ea580c" }} onClick={() => handleReserve(med.name, hosp.name)}>
                            {t.notifyMe}
                          </button>
                        )}
                        {hosp.status === "Out of Stock" && (
                          <button className="action-btn" style={{ background: "#6b7280" }} onClick={() => setPharmacyModal(hosp.name)}>
                            {t.viewDetails}
                          </button>
                        )}
                      </div>
                      {hosp.status === "Out of Stock" && (
                        <div className="pharmacy-suggestion">
                          <span>{t.notAvailable}</span>
                          <button className="pharmacy-btn" onClick={() => setPharmacyModal(hosp.name)}>
                            {t.checkNearestPharmacy}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}