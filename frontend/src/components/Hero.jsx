import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRobot } from "react-icons/fa";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      {/* Floating Leaves */}

      <img src="/images/leaf1.png" className="leaf leaf1" alt="" />
      <img src="/images/leaf2.png" className="leaf leaf2" alt="" />

      {/* LEFT */}

      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <span className="hero-badge">
          🌿 Smart Farming Starts Here
        </span>

        <h1>
          AI Powered
          <br />
          Multilingual
          <br />
          <span>Farming Assistant</span>
        </h1>

        <p>
          Get intelligent farming advice, crop disease detection,
          weather forecasting, and government schemes—
          all in one AI-powered platform.
        </p>

        <div className="hero-buttons">

          <Link to="/dashboard" className="primary-btn">
            Get Started
            <FaArrowRight />
          </Link>

          <Link to="/advice" className="secondary-btn">
            <FaRobot />
            Try AI
          </Link>

        </div>

      </motion.div>

      {/* RIGHT */}

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: .9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >

        {/* Drone */}

        <img
          src="/images/drone.png"
          className="drone"
          alt="Drone"
        />

        {/* Farmer */}

        <img
          src="/images/farmer.png"
          className="farmer"
          alt="Farmer"
        />

        {/* Robot */}

        <img
          src="/images/robot.png"
          className="robot"
          alt="Robot"
        />

        {/* Weather Card */}

        <div className="weather-card">

          <img
            src="/images/weather.png"
            alt="Weather"
          />

        </div>

        {/* Disease Card */}

        <div className="disease-card">

          🌱

          <h4>Disease Detection</h4>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;