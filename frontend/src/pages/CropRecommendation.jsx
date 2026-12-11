import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";
import "../styles/CropRecommendation.css";

function CropRecommendation() {
    // =====================================================
    // GET SELECTED WEBSITE LANGUAGE + TRANSLATIONS
    // =====================================================

    const { language, t } = useLanguage();

    // Crop recommendation translations are expected
    // inside translations.js under each language.
    //
    // Example:
    // translations.English.cropRecommendation.title
    //
    // To keep this page safe even if some translation
    // fields are missing, we use English as fallback.

    const cropT =
        t.cropRecommendation ||
        {};

    // =====================================================
    // FORM DATA
    // =====================================================

    const [formData, setFormData] = useState({
        soil_type: "",
        season: "",
        state: "",
        rainfall: "",
        temperature: "",
        previous_crop: "",
        soil_nitrogen: "",
        soil_phosphorus: "",
        soil_potassium: "",
        soil_ph: "",
    });

    // =====================================================
    // STATES
    // =====================================================

    const [recommendation, setRecommendation] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleChange = (e) => {
        const {
            name,
            value,
        } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // =====================================================
    // GET RECOMMENDATION
    // =====================================================

    const getRecommendation = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setRecommendation("");

        // =================================================
        // CHECK LOGIN
        // =================================================

        const token =
            localStorage.getItem("token");

        if (!token) {
            setError(
                cropT.loginRequired ||
                "Please login before using crop recommendation."
            );

            setLoading(false);
            return;
        }

        // =================================================
        // SEND REQUEST TO BACKEND
        // =================================================

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/crop-recommendation",

                {
                    ...formData,

                    // VERY IMPORTANT
                    // Send the language selected in Settings
                    language: language,
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json",
                    },
                }
            );

            console.log(
                "CROP RECOMMENDATION:",
                response.data
            );

            // =================================================
            // DISPLAY AI RESPONSE
            // =================================================

            setRecommendation(
                response.data.recommendation || ""
            );

        } catch (error) {
            console.error(
                "CROP RECOMMENDATION ERROR:",
                error
            );

            // Backend error
            if (error.response) {
                setError(
                    error.response.data.detail ||
                    cropT.recommendationError ||
                    "Unable to generate crop recommendation."
                );
            }

            // Network/backend connection error
            else {
                setError(
                    cropT.backendError ||
                    "Unable to connect to the backend."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // RESET FORM
    // =====================================================

    const resetForm = () => {
        setFormData({
            soil_type: "",
            season: "",
            state: "",
            rainfall: "",
            temperature: "",
            previous_crop: "",
            soil_nitrogen: "",
            soil_phosphorus: "",
            soil_potassium: "",
            soil_ph: "",
        });

        setRecommendation("");
        setError("");
    };

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="crop-page">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="crop-header">

                <div className="crop-icon">
                    🌱
                </div>

                <div>

                    <h1>
                        {cropT.title ||
                            "Crop Recommendation"}
                    </h1>

                    <p>
                        {cropT.subtitle ||
                            "Get AI-powered crop suggestions based on your soil, season and farm conditions."}
                    </p>

                </div>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <form
                className="crop-form"
                onSubmit={getRecommendation}
            >

                {/* =================================================
                    FARM INFORMATION
                ================================================= */}

                <div className="section-title">

                    <span>
                        🌾
                    </span>

                    <div>

                        <h2>
                            {cropT.farmInformation ||
                                "Farm Information"}
                        </h2>

                        <p>
                            {cropT.farmInformationDescription ||
                                "Enter your basic farm and growing conditions."}
                        </p>

                    </div>

                </div>


                <div className="form-grid">

                    {/* =================================================
                        SOIL TYPE
                    ================================================= */}

                    {/* =================================================
    SOIL TYPE
================================================= */}

<div className="form-group">

    <label>
        {cropT.soilType || "Soil Type"}
    </label>

    <select
        name="soil_type"
        value={formData.soil_type}
        onChange={handleChange}
        required
    >

        <option value="">
            {cropT.selectSoilType || "Select soil type"}
        </option>

        <option value="Loamy">
            {cropT.loamy || "Loamy"}
        </option>

        <option value="Sandy">
            {cropT.sandy || "Sandy"}
        </option>

        <option value="Silty">
            {cropT.silty || "Silty"}
        </option>

        <option value="Black Soil">
            {cropT.blackSoil || "Black Soil"}
        </option>

        <option value="Red Soil">
            {cropT.redSoil || "Red Soil"}
        </option>

    </select>

</div>


                    {/* =================================================
                        SEASON
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.season ||
                                "Season"}
                        </label>

                        <select
                            name="season"
                            value={formData.season}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                {cropT.selectSeason ||
                                    "Select season"}
                            </option>

                            <option value="Kharif">
                                {cropT.kharif ||
                                    "Kharif"}
                            </option>

                            <option value="Rabi">
                                {cropT.rabi ||
                                    "Rabi"}
                            </option>

                            <option value="Zaid">
                                {cropT.zaid ||
                                    "Zaid"}
                            </option>

                        </select>

                    </div>


                    {/* =================================================
                        STATE
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.state ||
                                "State"}
                        </label>

                        <input
                            type="text"
                            name="state"
                            placeholder={
                                cropT.statePlaceholder ||
                                "Example: Karnataka"
                            }
                            value={formData.state}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* =================================================
                        RAINFALL
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.rainfall ||
                                "Rainfall"}
                        </label>

                        <input
                            type="text"
                            name="rainfall"
                            placeholder={
                                cropT.rainfallPlaceholder ||
                                "Example: 800 mm"
                            }
                            value={formData.rainfall}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* =================================================
                        TEMPERATURE
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.temperature ||
                                "Temperature"}
                        </label>

                        <input
                            type="text"
                            name="temperature"
                            placeholder={
                                cropT.temperaturePlaceholder ||
                                "Example: 25°C"
                            }
                            value={formData.temperature}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* =================================================
                        PREVIOUS CROP
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.previousCrop ||
                                "Previous Crop"}
                        </label>

                        <input
                            type="text"
                            name="previous_crop"
                            placeholder={
                                cropT.previousCropPlaceholder ||
                                "Example: Maize"
                            }
                            value={formData.previous_crop}
                            onChange={handleChange}
                            required
                        />

                    </div>

                </div>


                {/* =================================================
                    SOIL DETAILS
                ================================================= */}

                <div className="section-title soil-section">

                    <span>
                        🧪
                    </span>

                    <div>

                        <h2>
                            {cropT.soilDetails ||
                                "Soil Details"}
                        </h2>

                        <p>
                            {cropT.soilDetailsDescription ||
                                "Provide available soil nutrient information."}
                        </p>

                    </div>

                </div>


                <div className="form-grid">

                    {/* =================================================
                        NITROGEN
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.soilNitrogen ||
                                "Soil Nitrogen"}
                        </label>

                        <select
                            name="soil_nitrogen"
                            value={
                                formData.soil_nitrogen
                            }
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                {cropT.selectLevel ||
                                    "Select level"}
                            </option>

                            <option value="Low">
                                {cropT.low ||
                                    "Low"}
                            </option>

                            <option value="Medium">
                                {cropT.medium ||
                                    "Medium"}
                            </option>

                            <option value="High">
                                {cropT.high ||
                                    "High"}
                            </option>

                        </select>

                    </div>


                    {/* =================================================
                        PHOSPHORUS
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.soilPhosphorus ||
                                "Soil Phosphorus"}
                        </label>

                        <select
                            name="soil_phosphorus"
                            value={
                                formData.soil_phosphorus
                            }
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                {cropT.selectLevel ||
                                    "Select level"}
                            </option>

                            <option value="Low">
                                {cropT.low ||
                                    "Low"}
                            </option>

                            <option value="Medium">
                                {cropT.medium ||
                                    "Medium"}
                            </option>

                            <option value="High">
                                {cropT.high ||
                                    "High"}
                            </option>

                        </select>

                    </div>


                    {/* =================================================
                        POTASSIUM
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.soilPotassium ||
                                "Soil Potassium"}
                        </label>

                        <select
                            name="soil_potassium"
                            value={
                                formData.soil_potassium
                            }
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                {cropT.selectLevel ||
                                    "Select level"}
                            </option>

                            <option value="Low">
                                {cropT.low ||
                                    "Low"}
                            </option>

                            <option value="Medium">
                                {cropT.medium ||
                                    "Medium"}
                            </option>

                            <option value="High">
                                {cropT.high ||
                                    "High"}
                            </option>

                        </select>

                    </div>


                    {/* =================================================
                        SOIL PH
                    ================================================= */}

                    <div className="form-group">

                        <label>
                            {cropT.soilPH ||
                                "Soil pH"}
                        </label>

                        <input
                            type="text"
                            name="soil_ph"
                            placeholder={
                                cropT.soilPHPlaceholder ||
                                "Example: 6.5"
                            }
                            value={formData.soil_ph}
                            onChange={handleChange}
                            required
                        />

                    </div>

                </div>


                {/* =================================================
                    SELECTED LANGUAGE
                ================================================= */}

                <div className="language-section">

                    <label>
                        🌐{" "}
                        {cropT.language ||
                            "Language"}
                    </label>

                    <div className="selected-language-info">

                        {language}

                    </div>

                    <p>
                        {cropT.languageDescription ||
                            "The recommendation will be generated in your selected website language."}
                    </p>

                </div>


                {/* =================================================
                    BUTTONS
                ================================================= */}

                <div className="button-row">

                    <button
                        type="submit"
                        className="recommend-button"
                        disabled={loading}
                    >

                        {loading
                            ? `🌱 ${
                                cropT.analyzing ||
                                "Analyzing Farm..."
                            }`
                            : `🌱 ${
                                cropT.getRecommendation ||
                                "Get Crop Recommendation"
                            }`
                        }

                    </button>


                    <button
                        type="button"
                        className="reset-button"
                        onClick={resetForm}
                    >

                        {cropT.reset ||
                            "Reset"}

                    </button>

                </div>

            </form>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div className="crop-error">

                    ⚠️ {error}

                </div>

            )}


            {/* =================================================
                AI RESULT
            ================================================= */}

            {recommendation && (

                <div className="recommendation-card">

                    <div className="result-header">

                        <div className="result-icon">
                            🌱
                        </div>

                        <div>

                            <h2>
                                {cropT.recommendationTitle ||
                                    "AI Crop Recommendation"}
                            </h2>

                            <p>
                                {cropT.language ||
                                    "Language"}:{" "}
                                {language}
                            </p>

                        </div>

                    </div>


                    <div className="recommendation-content">

                        {recommendation
                            .split("\n")
                            .map(
                                (line, index) => (

                                    <p key={index}>
                                        {
                                            line ||
                                            "\u00A0"
                                        }
                                    </p>

                                )
                            )
                        }

                    </div>

                </div>

            )}

        </div>
    );
}

export default CropRecommendation;