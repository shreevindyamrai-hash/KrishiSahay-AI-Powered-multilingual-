import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
    FaLeaf,
    FaSun,
    FaMoon,
    FaUserCircle,
    FaBars,
    FaTimes,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

import "../styles/Navbar.css";


function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const token = localStorage.getItem("token");

    const [menuOpen, setMenuOpen] = useState(false);


    // =========================================================
    // GLOBAL LANGUAGE
    // =========================================================

    const { language } = useLanguage();


    // =========================================================
    // NAVBAR TRANSLATIONS
    // =========================================================

    const translations = {

        English: {
            home: "Home",
            features: "Features",
            about: "About",
            contact: "Contact",
            dashboard: "Dashboard",
            advice: "AI Advice",
            cropRecommendation: "Crop Recommendation",
            disease: "Disease Detection",
            weather: "Weather",
            market: "Market Prices",
            schemes: "Govt Schemes",
            history: "History",
            profile: "Profile",
            signup: "Signup",
            login: "Login",
            logout: "Logout",
            tagline: "AI Powered Farming Assistant",
            lightMode: "Switch to light mode",
            darkMode: "Switch to dark mode",
        },

        Hindi: {
            home: "होम",
            features: "विशेषताएँ",
            about: "हमारे बारे में",
            contact: "संपर्क",
            dashboard: "डैशबोर्ड",
            advice: "AI सलाह",
            cropRecommendation: "फसल सुझाव",
            disease: "रोग पहचान",
            weather: "मौसम",
            market: "बाज़ार भाव",
            schemes: "सरकारी योजनाएँ",
            history: "इतिहास",
            profile: "प्रोफ़ाइल",
            signup: "साइन अप",
            login: "लॉगिन",
            logout: "लॉगआउट",
            tagline: "AI आधारित कृषि सहायक",
            lightMode: "लाइट मोड",
            darkMode: "डार्क मोड",
        },

        Malayalam: {
            home: "ഹോം",
            features: "സവിശേഷതകൾ",
            about: "ഞങ്ങളെക്കുറിച്ച്",
            contact: "ബന്ധപ്പെടുക",
            dashboard: "ഡാഷ്ബോർഡ്",
            advice: "AI ഉപദേശം",
            cropRecommendation: "വിള ശുപാർശ",
            disease: "രോഗ നിർണയം",
            weather: "കാലാവസ്ഥ",
            market: "വിപണി വില",
            schemes: "സർക്കാർ പദ്ധതികൾ",
            history: "ചരിത്രം",
            profile: "പ്രൊഫൈൽ",
            signup: "സൈൻ അപ്പ്",
            login: "ലോഗിൻ",
            logout: "ലോഗൗട്ട്",
            tagline: "AI അധിഷ്ഠിത കാർഷിക സഹായി",
            lightMode: "ലൈറ്റ് മോഡ്",
            darkMode: "ഡാർക്ക് മോഡ്",
        },

        Tamil: {
            home: "முகப்பு",
            features: "அம்சங்கள்",
            about: "எங்களைப் பற்றி",
            contact: "தொடர்பு",
            dashboard: "டாஷ்போர்டு",
            advice: "AI ஆலோசனை",
            cropRecommendation: "பயிர் பரிந்துரை",
            disease: "நோய் கண்டறிதல்",
            weather: "வானிலை",
            market: "சந்தை விலைகள்",
            schemes: "அரசு திட்டங்கள்",
            history: "வரலாறு",
            profile: "சுயவிவரம்",
            signup: "பதிவு",
            login: "உள்நுழைவு",
            logout: "வெளியேறு",
            tagline: "AI விவசாய உதவியாளர்",
            lightMode: "லைட் மோடு",
            darkMode: "டார்க் மோடு",
        },

        Telugu: {
            home: "హోమ్",
            features: "ఫీచర్లు",
            about: "మా గురించి",
            contact: "సంప్రదించండి",
            dashboard: "డ్యాష్‌బోర్డ్",
            advice: "AI సలహా",
            cropRecommendation: "పంట సిఫార్సు",
            disease: "వ్యాధి గుర్తింపు",
            weather: "వాతావరణం",
            market: "మార్కెట్ ధరలు",
            schemes: "ప్రభుత్వ పథకాలు",
            history: "చరిత్ర",
            profile: "ప్రొఫైల్",
            signup: "సైన్ అప్",
            login: "లాగిన్",
            logout: "లాగౌట్",
            tagline: "AI ఆధారిత వ్యవసాయ సహాయకుడు",
            lightMode: "లైట్ మోడ్",
            darkMode: "డార్క్ మోడ్",
        },

        Kannada: {
            home: "ಮುಖಪುಟ",
            features: "ವೈಶಿಷ್ಟ್ಯಗಳು",
            about: "ನಮ್ಮ ಬಗ್ಗೆ",
            contact: "ಸಂಪರ್ಕಿಸಿ",
            dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            advice: "AI ಸಲಹೆ",
            cropRecommendation: "ಬೆಳೆ ಶಿಫಾರಸು",
            disease: "ರೋಗ ಪತ್ತೆ",
            weather: "ಹವಾಮಾನ",
            market: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
            schemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
            history: "ಇತಿಹಾಸ",
            profile: "ಪ್ರೊಫೈಲ್",
            signup: "ಸೈನ್ ಅಪ್",
            login: "ಲಾಗಿನ್",
            logout: "ಲಾಗ್‌ಔಟ್",
            tagline: "AI ಆಧಾರಿತ ಕೃಷಿ ಸಹಾಯಕ",
            lightMode: "ಲೈಟ್ ಮೋಡ್",
            darkMode: "ಡಾರ್ಕ್ ಮೋಡ್",
        },

        Marathi: {
            home: "मुख्यपृष्ठ",
            features: "वैशिष्ट्ये",
            about: "आमच्याबद्दल",
            contact: "संपर्क",
            dashboard: "डॅशबोर्ड",
            advice: "AI सल्ला",
            cropRecommendation: "पीक शिफारस",
            disease: "रोग ओळख",
            weather: "हवामान",
            market: "बाजार भाव",
            schemes: "सरकारी योजना",
            history: "इतिहास",
            profile: "प्रोफाइल",
            signup: "साइन अप",
            login: "लॉगिन",
            logout: "लॉगआउट",
            tagline: "AI आधारित कृषी सहाय्यक",
            lightMode: "लाईट मोड",
            darkMode: "डार्क मोड",
        },

        Bengali: {
            home: "হোম",
            features: "বৈশিষ্ট্য",
            about: "আমাদের সম্পর্কে",
            contact: "যোগাযোগ",
            dashboard: "ড্যাশবোর্ড",
            advice: "AI পরামর্শ",
            cropRecommendation: "ফসল সুপারিশ",
            disease: "রোগ শনাক্তকরণ",
            weather: "আবহাওয়া",
            market: "বাজার দর",
            schemes: "সরকারি প্রকল্প",
            history: "ইতিহাস",
            profile: "প্রোফাইল",
            signup: "সাইন আপ",
            login: "লগইন",
            logout: "লগআউট",
            tagline: "AI চালিত কৃষি সহায়ক",
            lightMode: "লাইট মোড",
            darkMode: "ডার্ক মোড",
        },

        Gujarati: {
            home: "હોમ",
            features: "વિશેષતાઓ",
            about: "અમારા વિશે",
            contact: "સંપર્ક",
            dashboard: "ડેશબોર્ડ",
            advice: "AI સલાહ",
            cropRecommendation: "પાક ભલામણ",
            disease: "રોગ ઓળખ",
            weather: "હવામાન",
            market: "બજાર ભાવ",
            schemes: "સરકારી યોજનાઓ",
            history: "ઇતિહાસ",
            profile: "પ્રોફાઇલ",
            signup: "સાઇન અપ",
            login: "લૉગિન",
            logout: "લૉગઆઉટ",
            tagline: "AI આધારિત કૃષિ સહાયક",
            lightMode: "લાઇટ મોડ",
            darkMode: "ડાર્ક મોડ",
        },

    };


    const t =
        translations[language] ||
        translations.English;


    // =========================================================
    // DARK MODE
    // =========================================================

    const [isDark, setIsDark] = useState(() => {

        const dark =
            localStorage.getItem("theme") === "dark";

        if (dark) {
            document.body.classList.add("dark-theme");
        }

        return dark;
    });


    const toggleTheme = () => {

        const next = !isDark;

        setIsDark(next);

        localStorage.setItem(
            "theme",
            next ? "dark" : "light"
        );

        document.body.classList.toggle(
            "dark-theme",
            next
        );
    };


    // =========================================================
    // LOGOUT
    // =========================================================

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

        window.location.reload();
    };


    // =========================================================
    // ACTIVE LINK
    // =========================================================

    const isActive = (path) => {

        return location.pathname === path;

    };


    // =========================================================
    // LOGGED OUT LINKS
    // =========================================================

    const loggedOutLinks = [

        {
            to: "/",
            label: t.home,
        },

        {
            to: "/features",
            label: t.features,
        },

        {
            to: "/about",
            label: t.about,
        },

        {
            to: "/contact",
            label: t.contact,
        },

    ];


    // =========================================================
    // LOGGED IN LINKS
    // =========================================================

    const loggedInLinks = [

        {
            to: "/",
            label: t.home,
        },

        {
            to: "/dashboard",
            label: t.dashboard,
        },

        {
            to: "/advice",
            label: t.advice,
        },

        {
            to: "/crop-recommendation",
            label: t.cropRecommendation,
        },

        {
            to: "/disease",
            label: t.disease,
        },

        {
            to: "/weather",
            label: t.weather,
        },

        {
            to: "/market",
            label: t.market,
        },

        {
            to: "/schemes",
            label: t.schemes,
        },

        {
            to: "/history",
            label: t.history,
        },

        {
            to: "/profile",
            label: t.profile,
        },

    ];


    const links = token
        ? loggedInLinks
        : loggedOutLinks;


    // =========================================================
    // CLOSE MOBILE MENU
    // =========================================================

    const closeMenu = () => {

        setMenuOpen(false);

    };


    // =========================================================
    // UI
    // =========================================================

    return (

        <nav className="navbar">


            {/* =================================================
                LOGO
            ================================================= */}

            <Link
                to="/"
                className="navbar-logo"
                onClick={closeMenu}
            >

                <div className="logo-circle">

                    <FaLeaf />

                </div>


                <div className="logo-text">

                    <h2>

                        Krishi<span>Sahay</span>

                    </h2>

                    <small>

                        {t.tagline}

                    </small>

                </div>

            </Link>


            {/* =================================================
                MOBILE MENU
            ================================================= */}

            <button
                className="menu-icon"
                onClick={() =>
                    setMenuOpen(!menuOpen)
                }
                aria-label="Toggle navigation menu"
            >

                {menuOpen
                    ? <FaTimes />
                    : <FaBars />
                }

            </button>


            {/* =================================================
                NAVIGATION
            ================================================= */}

            <ul
                className={
                    menuOpen
                        ? "nav-links active"
                        : "nav-links"
                }
            >

                {links.map((item) => (

                    <li key={item.to}>

                        <Link
                            to={item.to}
                            className={
                                isActive(item.to)
                                    ? "active"
                                    : ""
                            }
                            onClick={closeMenu}
                        >

                            {item.label}

                        </Link>

                    </li>

                ))}


                {/* SIGNUP */}

                {!token && (

                    <li>

                        <Link
                            to="/signup"
                            className={
                                isActive("/signup")
                                    ? "active"
                                    : ""
                            }
                            onClick={closeMenu}
                        >

                            {t.signup}

                        </Link>

                    </li>

                )}

            </ul>


            {/* =================================================
                RIGHT SIDE ACTIONS
            ================================================= */}

            <div className="navbar-actions">


                {/* DARK MODE */}

                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={
                        isDark
                            ? t.lightMode
                            : t.darkMode
                    }
                    title={
                        isDark
                            ? t.lightMode
                            : t.darkMode
                    }
                >

                    {isDark
                        ? <FaMoon />
                        : <FaSun />
                    }

                </button>


                {/* LOGIN / LOGOUT */}

                {!token ? (

                    <Link
                        to="/login"
                        className="login-btn"
                        onClick={closeMenu}
                    >

                        <FaUserCircle />

                        <span>
                            {t.login}
                        </span>

                    </Link>

                ) : (

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >

                        {t.logout}

                    </button>

                )}

            </div>


        </nav>

    );

}


export default Navbar;