import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Auth from "./pages/Auth";
import BookAppointment from "./pages/BookAppointment";
import Dashboard from "./pages/Dashboard";
import Medication from "./pages/Medication";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/medication" element={<Medication />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/book-appointment" element={<BookAppointment />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;