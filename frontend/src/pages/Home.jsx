import { Link } from "react-router-dom";

import {
  FaRobot,
  FaCloudSun,
  FaSeedling,
  FaUniversity,
  FaArrowRight,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";
import "../styles/Home.css";

function Home() {
  const { t } = useLanguage();

  const home = t?.home || {};
  const advice = t?.advice || {};
  const disease = t?.disease || {};
  const weather = t?.weather || {};
  const market = t?.market || {};

  return (
    <div className="home">

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-left">

          <h1>
            {home.title || "Smart Farming with AI"}
          </h1>

          <p>
            {home.subtitle ||
              "Your intelligent farming companion for better agricultural decisions."}
          </p>

          <Link to="/signup" className="hero-btn">
            {home.getStarted || "Get Started"}
            <FaArrowRight />
          </Link>

        </div>

        <div className="hero-right">

          <img
            src="/farmer.png"
            alt="Farmer"
          />

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="features">

        <h2>
          {home.featuresTitle || "Our Features"}
        </h2>


        <div className="feature-grid">

          {/* AI ADVICE */}

          <div className="feature-card">

            <FaRobot />

            <h3>
              {home.aiAdvice || "AI Farming Advice"}
            </h3>

            <p>
              {advice.subtitle ||
                "Get intelligent farming guidance for your crops."}
            </p>

          </div>


          {/* DISEASE */}

          <div className="feature-card">

            <FaSeedling />

            <h3>
              {home.disease || "Disease Detection"}
            </h3>

            <p>
              {disease.chooseImage ||
                "Identify crop diseases using crop images."}
            </p>

          </div>


          {/* WEATHER */}

          <div className="feature-card">

            <FaCloudSun />

            <h3>
              {home.weather || "Weather Updates"}
            </h3>

            <p>
              {weather.weatherForecast ||
                "Check weather information for better farming."}
            </p>

          </div>


          {/* MARKET */}

          <div className="feature-card">

            <FaUniversity />

            <h3>
              {home.market || "Market Prices"}
            </h3>

            <p>
              {market.noData ||
                "Check agricultural market prices."}
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;