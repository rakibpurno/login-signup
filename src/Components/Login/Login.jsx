import React, { useState } from "react";
import "./Login.css";

const Login = () => {

  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="login-container">

      <div className="login-box">

        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        <form>

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="login-input"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="login-input"
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="login-input"
            />
          )}

          <button className="login-btn">
            {isLogin ? "Login" : "Sign Up"}
          </button>

        </form>


        <p className="login-toggle">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            onClick={() => setIsLogin(!isLogin)}
          >

            {isLogin ? " Sign Up" : " Login"}

          </span>

        </p>

      </div>

    </div>
  );
};

export default Login;
