import React from "react";
import "../styles/style.css";

function Header() {
  return (
    <div className="header">

      <div className="header-top">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          className="profile-img"
        />

        <div>
          <h2>Muhammed Janees</h2>
          <p>Male | 39 years old | +9876543210</p>
          <br></br>
          <p className="view-details">View Details</p>

          {/* <p className="phone-text"> 9876543210</p> */}
        </div>
      </div>
    </div>
  );
}

export default Header;