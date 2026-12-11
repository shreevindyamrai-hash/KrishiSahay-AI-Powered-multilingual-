import { useState } from "react";
import "../styles/Settings.css";

import { useLanguage } from "../context/LanguageContext";

function Settings() {

    const {
        language,
        changeLanguage,
        languages,
    } = useLanguage();


    // =====================================================
    // NOTIFICATION SETTINGS
    // =====================================================

    const [weatherAlerts, setWeatherAlerts] = useState(
        localStorage.getItem("weatherAlerts") !== "false"
    );

    const [marketAlerts, setMarketAlerts] = useState(
        localStorage.getItem("marketAlerts") !== "false"
    );

    const [farmingAlerts, setFarmingAlerts] = useState(
        localStorage.getItem("farmingAlerts") !== "false"
    );


    // =====================================================
    // TEMPERATURE UNIT
    // =====================================================

    const [temperatureUnit, setTemperatureUnit] = useState(
        localStorage.getItem("temperatureUnit") || "C"
    );


    // =====================================================
    // WEATHER ALERT
    // =====================================================

    const handleWeatherAlerts = () => {

        const newValue = !weatherAlerts;

        setWeatherAlerts(newValue);

        localStorage.setItem(
            "weatherAlerts",
            newValue
        );
    };


    // =====================================================
    // MARKET ALERT
    // =====================================================

    const handleMarketAlerts = () => {

        const newValue = !marketAlerts;

        setMarketAlerts(newValue);

        localStorage.setItem(
            "marketAlerts",
            newValue
        );
    };


    // =====================================================
    // FARMING ALERT
    // =====================================================

    const handleFarmingAlerts = () => {

        const newValue = !farmingAlerts;

        setFarmingAlerts(newValue);

        localStorage.setItem(
            "farmingAlerts",
            newValue
        );
    };


    // =====================================================
    // TEMPERATURE UNIT
    // =====================================================

    const handleTemperatureUnit = (e) => {

        const value = e.target.value;

        setTemperatureUnit(value);

        localStorage.setItem(
            "temperatureUnit",
            value
        );

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="settings-page">

            <div className="settings-container">

                <h1>
                    ⚙️ Settings
                </h1>

                <p className="settings-description">
                    Manage your KrishiSahay preferences
                </p>


                {/* =================================================
                    WEBSITE LANGUAGE
                ================================================= */}

                <div className="settings-card">

                    <div className="settings-icon">
                        🌐
                    </div>

                    <div className="settings-content">

                        <h2>
                            Website Language
                        </h2>

                        <p>
                            Choose the language you want
                            to use throughout KrishiSahay.
                        </p>

                        <select
                            value={language}
                            onChange={(e) =>
                                changeLanguage(e.target.value)
                            }
                        >

                            {languages.map((item) => (

                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>

                            ))}

                        </select>

                        <div className="selected-language">

                            Current language:{" "}

                            <strong>
                                {language}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    TEMPERATURE UNIT
                ================================================= */}

                <div className="settings-card">

                    <div className="settings-icon">
                        🌡️
                    </div>

                    <div className="settings-content">

                        <h2>
                            Temperature Unit
                        </h2>

                        <p>
                            Choose how temperature should
                            be displayed on the Weather page.
                        </p>

                        <select
                            value={temperatureUnit}
                            onChange={handleTemperatureUnit}
                        >

                            <option value="C">
                                Celsius (°C)
                            </option>

                            <option value="F">
                                Fahrenheit (°F)
                            </option>

                        </select>

                        <div className="selected-language">

                            Current unit:{" "}

                            <strong>
                                {temperatureUnit === "C"
                                    ? "Celsius (°C)"
                                    : "Fahrenheit (°F)"
                                }
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    NOTIFICATIONS
                ================================================= */}

                <div className="settings-card">

                    <div className="settings-icon">
                        🔔
                    </div>

                    <div className="settings-content">

                        <h2>
                            Notifications
                        </h2>

                        <p>
                            Choose which farming notifications
                            you want to receive.
                        </p>


                        {/* =================================================
                            WEATHER ALERT
                        ================================================= */}

                        <div className="setting-option">

                            <div>

                                <strong>
                                    🌤️ Weather Alerts
                                </strong>

                                <span>
                                    Receive important weather updates.
                                </span>

                            </div>

                            <button
                                type="button"
                                className={`toggle-button ${
                                    weatherAlerts
                                        ? "active"
                                        : ""
                                }`}
                                onClick={handleWeatherAlerts}
                            >

                                <span></span>

                            </button>

                        </div>


                        {/* =================================================
                            MARKET ALERT
                        ================================================= */}

                        <div className="setting-option">

                            <div>

                                <strong>
                                    📈 Market Price Updates
                                </strong>

                                <span>
                                    Receive updates about agricultural
                                    market prices.
                                </span>

                            </div>

                            <button
                                type="button"
                                className={`toggle-button ${
                                    marketAlerts
                                        ? "active"
                                        : ""
                                }`}
                                onClick={handleMarketAlerts}
                            >

                                <span></span>

                            </button>

                        </div>


                        {/* =================================================
                            FARMING ADVICE
                        ================================================= */}

                        <div className="setting-option">

                            <div>

                                <strong>
                                    🌾 Farming Advice
                                </strong>

                                <span>
                                    Receive useful farming recommendations.
                                </span>

                            </div>

                            <button
                                type="button"
                                className={`toggle-button ${
                                    farmingAlerts
                                        ? "active"
                                        : ""
                                }`}
                                onClick={handleFarmingAlerts}
                            >

                                <span></span>

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Settings;