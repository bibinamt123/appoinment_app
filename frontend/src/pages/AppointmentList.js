import React, { useEffect, useState } from "react";
import API from "../api";
import Header from "../components/Header";
import AppointmentCard from "../components/AppointmentCard";
import BottomNav from "../components/BottomNav";
import "../styles/style.css";
import { useNavigate } from "react-router-dom";

function AppointmentList() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await API.get("/appointments");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Header />

      {/* 🔥 Tabs Section */}
      <div className="tabs">
        <span className="active-tab">Appointments</span>
        <span className="inactive-tab">Clinic Notes</span>
        <span className="inactive-tab">Prescriptions</span>
      </div>

      {/* 🔥 Appointment List */}
      <div style={{ padding: "10px" }}>
        {data.length === 0 ? (
          <p>No appointments found</p>
        ) : (
          data.map((item) => (
            <AppointmentCard key={item._id} item={item} />
          ))
        )}
      </div>

      {/* 🔥 Floating Add Button */}
      <div
        className="fab"
        onClick={() => navigate("/add")}
        style={{ cursor: "pointer" }}
      >
        +
      </div>

      <BottomNav />
    </div>
  );
}

export default AppointmentList;