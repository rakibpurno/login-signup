import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

const Signup = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {

    const user = { email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful");

    navigate("/login");

  };

  return (

    <div className="signup-container">

      <div className="signup-box">

        <h2>Create Account</h2>

        <p className="subtitle">
          Signup to get started
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleSignup}>
          Signup
        </button>

        <p className="login-text">
          Already have account?
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>

  );

};

export default Signup;
