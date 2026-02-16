import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Verify.css"; // Import the CSS file

const Verify = () => {
  const navigate = useNavigate();
  const [inputCode, setInputCode] = useState("");

  const handleVerify = () => {
    const realCode = localStorage.getItem("code");

    if (inputCode === realCode) {
      alert("Login Successful");
      navigate("/");
    } else {
      alert("Wrong Code");
    }
  };

  return (
    <div className="verify-container">
      <div className="verify-card">
        <h2 className="verify-title">Enter Verification Code</h2>

        <input
          className="verify-input"
          type="text"
          placeholder="Enter code here"
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
        />

        <button className="verify-button" onClick={handleVerify}>
          Verify
        </button>
      </div>
    </div>
  );
};

export default Verify;
