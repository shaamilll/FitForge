import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="register-page">
      <motion.div
        className="register-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="logo">
          Fit<span>Forge</span>
        </div>

        <h1>Create Account</h1>
        <p className="subtitle">
          Start your fitness journey today
        </p>

        <form>
          <div className="input-box">
            <FiUser />
            <input
              type="text"
              placeholder="Full Name"
              required
            />
          </div>

          <div className="input-box">
            <FiMail />
            <input
              type="email"
              placeholder="Email Address"
              required
            />
          </div>

          <div className="input-box">
            <FiLock />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />

            <span
              className="eye"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>

          <button className="register-btn">
            Register
          </button>
        </form>

        <p className="login-text">
          Already have an account?
          <span> Login</span>
        </p>
      </motion.div>

      <div className="circle one"></div>
      <div className="circle two"></div>
    </div>
  );
}

export default Register;