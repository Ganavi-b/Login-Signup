import React from "react";
import "./LoginSignup.css";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const LoginSignup = () => {
  const [action, setAction] = React.useState("Sign Up");
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="background">
      <div className="container">
        <div className="header">
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>

        <div className="inputs">
          {action === "Login" ? null : (
            <div className="input">
              <FaUser className="input-icon" />
              <input type="text" placeholder="Name" />
            </div>
          )}

          <div className="input">
            <FaEnvelope className="input-icon" />
            <input type="email" placeholder="Email" />
          </div>

          <div className="input">
            <FaLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
            />

            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>

        {/* Show only in Login page */}
        {action === "Login" && (
          <div className="options">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <span className="forgot-link">
              Forgot Password?
            </span>
          </div>
        )}

        <div className="submit-container">
          <div
            className={action === "Login" ? "submit gray" : "submit"}
            onClick={() => setAction("Sign Up")}
          >
            Sign Up
          </div>

          <div
            className={action === "Sign Up" ? "submit gray" : "submit"}
            onClick={() => setAction("Login")}
          >
            Log In
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;