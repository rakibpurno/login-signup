import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const storedUser =
      JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      email === storedUser.email &&
      password === storedUser.password
    ){

      const code =
        Math.floor(100000 + Math.random()*900000);

      localStorage.setItem("code", code);

      alert("Verification Code: " + code);

      navigate("/verify");

    }
    else{

      alert("Invalid login");

    }

  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Login to continue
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

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="signup-text">

          Don't have account?

          <Link to="/signup"> Signup</Link>

        </p>

      </div>

    </div>

  );

};

export default Login;
