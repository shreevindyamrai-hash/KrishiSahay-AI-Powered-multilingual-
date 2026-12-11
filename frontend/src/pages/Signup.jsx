import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
  FaLock
} from "react-icons/fa";

import "../styles/Signup.css";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    state: "",
    language: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const register = async (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.state ||
      !formData.language ||
      !formData.password
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/signup",
        formData
      );

      console.log("Signup response:", response.data);

      alert("Registration Successful");

      navigate("/login");

    } catch (err) {

      console.error("Signup error:", err);

      if (err.response?.data?.detail) {

        const detail = err.response.data.detail;

        if (Array.isArray(detail)) {

          const message = detail
            .map((item) => {

              if (typeof item === "string") {
                return item;
              }

              const field = item.loc
                ? item.loc[item.loc.length - 1]
                : "unknown field";

              return `${field}: ${item.msg || "Invalid value"}`;

            })
            .join("\n");

          alert(message);

        } else {

          alert(String(detail));

        }

      } else {

        alert("Signup Failed. Please try again.");

      }

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="signup-page">

      <div className="signup-box">

        {/* Heading */}

        <h1>
          Create Account 🌱
        </h1>

        <p>
          Join KrishiSahay and start smart farming.
        </p>

        <form onSubmit={register}>

          {/* Full Name */}

          <div className="input-box">

            <FaUser />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>

          {/* Phone */}

          <div className="input-box">

            <FaPhone />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

          </div>

          {/* State */}

          <div className="input-box">

            <FaMapMarkerAlt />

            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            >

              <option value="">
                Select State
              </option>

              <option value="Karnataka">
                Karnataka
              </option>

              <option value="Kerala">
                Kerala
              </option>

              <option value="Tamil Nadu">
                Tamil Nadu
              </option>

              <option value="Andhra Pradesh">
                Andhra Pradesh
              </option>

              <option value="Telangana">
                Telangana
              </option>

              <option value="Maharashtra">
                Maharashtra
              </option>

              <option value="West Bengal">
                West Bengal
              </option>

              <option value="Gujarat">
                Gujarat
              </option>

              <option value="Punjab">
                Punjab
              </option>

              <option value="Haryana">
                Haryana
              </option>

              <option value="Uttar Pradesh">
                Uttar Pradesh
              </option>

              <option value="Madhya Pradesh">
                Madhya Pradesh
              </option>

              <option value="Rajasthan">
                Rajasthan
              </option>

              <option value="Bihar">
                Bihar
              </option>

              <option value="Odisha">
                Odisha
              </option>

              <option value="Other">
                Other
              </option>

            </select>

          </div>

          {/* Language */}

          <div className="input-box">

            <FaGlobe />

            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              required
            >

              <option value="">
                Select Preferred Language
              </option>

              <option value="English">
                English
              </option>

              <option value="Hindi">
                Hindi
              </option>

              <option value="Kannada">
                Kannada
              </option>

              <option value="Malayalam">
                Malayalam
              </option>

              <option value="Tamil">
                Tamil
              </option>

              <option value="Telugu">
                Telugu
              </option>

              <option value="Marathi">
                Marathi
              </option>

              <option value="Bengali">
                Bengali
              </option>

            </select>

          </div>

          {/* Password */}

          <div className="input-box">

            <FaLock />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          </div>

          {/* Button */}

          <button
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Creating Account..."
              : "Create Account"
            }

          </button>

        </form>

        {/* Login */}

        <p className="login-link">

          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Signup;