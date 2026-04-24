import React from "react";

function AppointmentCard({ item }) {

  const getStatusClass = () => {
    const status = item.status?.toLowerCase();

    if (status === "completed") return "status-completed";
    if (status === "engaged") return "status-engaged";

    return "status-upcoming";
  };

  return (
    <div className="card">
      
      {/* LEFT */}
      <div>
        <h4>{item.doctor}</h4>

        <p className="icon-text">
          📅 {item.date} &nbsp;&nbsp;
          ⏰ {item.time}
        </p>
      </div>

      {/* RIGHT */}
      <div style={{ textAlign: "right" }}>
        
        <div className={getStatusClass()}>
          {(item.status || "Upcoming").toUpperCase()}
        </div>

        <div className="dropdown-icon">⌄</div>

      </div>

    </div>
  );
}

export default AppointmentCard;