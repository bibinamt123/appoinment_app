import React, { useState } from "react";
import API from "../api";
import "../styles/style.css";
import { useNavigate } from "react-router-dom";

function AddAppointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    doctor: "",
    date: "",
    time: "",
    status: ""   // ✅ FIXED
  });

  const handleSubmit = async () => {
    if (!form.doctor || !form.date || !form.time || !form.status) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/appointments", form);
      alert("Appointment Added");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Error adding appointment");
    }
  };

  return (
    <div className="container">
      <h2>Appointment</h2>

      {/* DOCTOR */}
      <select
        className="input-box"
        value={form.doctor}
        onChange={(e) => setForm({ ...form, doctor: e.target.value })}
      >
        <option value="">Select Doctor</option>
        <option value="Dr Iqbal Muhammed">Dr Iqbal Muhammed</option>
        <option value="Dr Krishna Dhas">Dr Krishna Dhas</option>
        <option value="Dr Bijeesh Ragavan">Dr Bijeesh Ragavan</option>
      </select>

      {/* DATE */}
      <input
        type="date"
        className="input-box"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      {/* TIME */}
      <input
        type="time"
        className="input-box"
        value={form.time}
        onChange={(e) => setForm({ ...form, time: e.target.value })}
      />

      {/* ✅ STATUS DROPDOWN */}
      <select
        className="input-box"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="">Select Status</option>
        <option value="Upcoming">Upcoming</option>
        <option value="Engaged">Engaged</option>
        <option value="Completed">Completed</option>
      </select>

      <button className="btn" onClick={handleSubmit}>
        SUBMIT
      </button>

      <button
        className="btn"
        style={{ marginTop: "10px", background: "#ccc", color: "#000" }}
        onClick={() => navigate("/")}
      >
        BACK
      </button>
    </div>
  );
}

export default AddAppointment;