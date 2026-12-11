import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUserAlt, FaLock } from "react-icons/fa";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/login",
        {
          phone,
          password,
        }
      );

      // ==========================================
      // SAVE LOGIN TOKEN
      // ==========================================

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      // ==========================================
      // SAVE FARMER INFORMATION
      // ==========================================

      const farmer = res.data.farmer;

      if (farmer) {
        // Save complete farmer object
        localStorage.setItem(
          "farmer",
          JSON.stringify(farmer)
        );

        // Save individual values
        localStorage.setItem(
          "farmerId",
          String(farmer.id)
        );

        localStorage.setItem(
          "farmerName",
          farmer.name
        );

        localStorage.setItem(
          "farmerPhone",
          farmer.phone
        );

        localStorage.setItem(
          "farmerState",
          farmer.state
        );

        localStorage.setItem(
          "farmerLanguage",
          farmer.language
        );
      }

      alert("Login Successful");

      navigate("/dashboard");

      window.location.reload();

    } catch (err) {
      console.error("Login error:", err);

      if (err.response?.data?.detail) {
        alert(err.response.data.detail);
      } else {
        alert(
          "Login failed. Please check your phone number and password."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-box">

        <h1>
          Welcome Back 👋
        </h1>

        <p>
          Login to continue using KrishiSahay
        </p>

        <form onSubmit={login}>

          {/* PHONE */}

          <div className="input-box">

            <FaUserAlt />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

          </div>

          {/* PASSWORD */}

          <div className="input-box">

            <FaLock />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login"
            }
          </button>

        </form>

        {/* SIGNUP LINK */}

        <p className="signup-link">

          Don't have an account?{" "}

          <Link to="/signup">
            Signup
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;