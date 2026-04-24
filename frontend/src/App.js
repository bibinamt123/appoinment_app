import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppointmentList from "./pages/AppointmentList";
import AddAppointment from "./pages/AddAppointment";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppointmentList />} />
        <Route path="/add" element={<AddAppointment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;