import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiLock,
  FiCalendar,
  FiActivity,
} from "react-icons/fi";
import "./Register.css";

function Register() {
  return (
    <div className="register-page">

      <motion.div
        className="register-container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >

        <div className="brand">
          Fit<span>Forge</span>
        </div>

        <h1>Create Your Account</h1>
        <p>
          Start your fitness journey with FitForge
        </p>


        <form>

          <div className="row">

            <div className="input-group">
              <FiUser />
              <input 
                type="text"
                placeholder="Full Name"
                required
              />
            </div>


            <div className="input-group">
              <FiMail />
              <input 
                type="email"
                placeholder="Email"
                required
              />
            </div>

          </div>


          <div className="row">

            <div className="input-group">
              <FiLock />
              <input
                type="password"
                placeholder="Password"
                required
              />
            </div>


            <div className="input-group">
              <FiCalendar />
              <input
                type="number"
                placeholder="Age"
              />
            </div>

          </div>


          <div className="row">

            <select>
              <option>Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>


            <div className="input-group">
              <FiActivity />
              <input
                type="number"
                placeholder="Height (cm)"
              />
            </div>

          </div>


          <div className="input-group weight">

            <input
              type="number"
              placeholder="Weight (kg)"
            />

          </div>



          <button>
            Create Account
          </button>


          <div className="login">
            Already have an account?
            <span> Login</span>
          </div>

        </form>

      </motion.div>


      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

    </div>
  );
}

export default Register;