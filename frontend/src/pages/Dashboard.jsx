import { Link, useNavigate } from "react-router-dom";

import {
  FaRobot,
  FaCloudSun,
  FaLeaf,
  FaHistory,
  FaUniversity,
  FaCamera,
  FaChartLine,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaSeedling,
  FaExclamationCircle,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const { t } = useLanguage();

  // -----------------------------------------------------
  // TRANSLATION SAFETY
  // -----------------------------------------------------

  const dashboard = t?.dashboard || {};
  const common = t?.common || {};

  // -----------------------------------------------------
  // FARMER INFO
  // -----------------------------------------------------

  const farmerName =
    localStorage.getItem("farmerName") || "Farmer";

  const farmerState =
    localStorage.getItem("farmerState") || "Karnataka";

  // -----------------------------------------------------
  // NAV ITEMS
  // -----------------------------------------------------

  const navItems = [
    {
      to: "/dashboard",
      label: common.dashboard || "Dashboard",
      icon: <FaSeedling />,
    },
    {
      to: "/advice",
      label: common.advice || "AI Advice",
      icon: <FaRobot />,
    },
    {
      to: "/schemes",
      label: common.schemes || "Govt Schemes",
      icon: <FaUniversity />,
    },
    {
      to: "/market",
      label: common.market || "Market Prices",
      icon: <FaChartLine />,
    },
    {
      to: "/disease",
      label: common.disease || "Disease Detection",
      icon: <FaCamera />,
    },
    {
      to: "/weather",
      label: common.weather || "Weather",
      icon: <FaCloudSun />,
    },
    {
      to: "/history",
      label: common.history || "History",
      icon: <FaHistory />,
    },
    {
      to: "/profile",
      label: common.profile || "Profile",
      icon: <FaLeaf />,
    },
  ];

  // -----------------------------------------------------
  // SUMMARY CARDS
  // -----------------------------------------------------

  const summaryCards = [
    {
      title: dashboard.aiAdvice || "AI Advice",
      subtitle:
        dashboard.aiAdviceDescription ||
        "Get instant help for your crops",
      icon: <FaSeedling />,
      tone: "green",
      to: "/advice",
    },

    {
      title: dashboard.marketPrices || "Market Prices",
      subtitle:
        dashboard.marketPricesDescription ||
        "Check today's mandi rates",
      icon: <FaChartLine />,
      tone: "amber",
      to: "/market",
    },

    {
      title: dashboard.schemes || "Schemes",
      subtitle:
        dashboard.schemesDescription ||
        "Explore government schemes",
      icon: <FaUniversity />,
      tone: "blue",
      to: "/schemes",
    },

    {
      title: dashboard.weather || "Weather",
      subtitle: `${dashboard.weatherDescription || "Live conditions in"} ${farmerState}`,
      icon: <FaCloudSun />,
      tone: "sky",
      to: "/weather",
    },
  ];

  // -----------------------------------------------------
  // QUICK ACTIONS
  // -----------------------------------------------------

  const quickActions = [
    {
      label:
        dashboard.askAIAdvisor ||
        "Ask AI Advisor",

      note:
        dashboard.askAIAdvisorNote ||
        "Get help for crop problems",

      icon: <FaRobot />,
      to: "/advice",
    },

    {
      label:
        dashboard.checkPrices ||
        "Check Prices",

      note:
        dashboard.checkPricesNote ||
        "View market rates",

      icon: <FaChartLine />,
      to: "/market",
    },

    {
      label:
        dashboard.findSchemes ||
        "Find Schemes",

      note:
        dashboard.findSchemesNote ||
        "Government benefits",

      icon: <FaUniversity />,
      to: "/schemes",
    },

    {
      label:
        dashboard.cropGuide ||
        "Crop Guide",

      note:
        dashboard.cropGuideNote ||
        "Learn about crops",

      icon: <FaCamera />,
      to: "/disease",
    },
  ];

  // -----------------------------------------------------
  // RECENT CONVERSATIONS
  // -----------------------------------------------------

  const recentConversations = [
    {
      title:
        dashboard.tomatoLeafProblem ||
        "Tomato Leaf Problem",

      note:
        dashboard.tomatoLeafNote ||
        "Got advice on leaf curl disease",

      time:
        dashboard.twoHoursAgo ||
        "2 hours ago",

      icon: <FaLeaf />,
    },

    {
      title:
        dashboard.paddyYellowing ||
        "Paddy Yellowing",

      note:
        dashboard.paddyYellowingNote ||
        "Nutrient deficiency solution",

      time:
        dashboard.oneDayAgo ||
        "1 day ago",

      icon: <FaSeedling />,
    },
  ];

  // -----------------------------------------------------
  // IMPORTANT UPDATES
  // -----------------------------------------------------

  const importantUpdates = [
    {
      title:
        dashboard.newSchemeAvailable ||
        "New Scheme Available",

      note:
        dashboard.newSchemeNote ||
        "PM Kisan Yojana registration open",

      time:
        dashboard.threeHoursAgo ||
        "3 hours ago",

      icon: <FaUniversity />,
    },

    {
      title:
        dashboard.marketPriceAlert ||
        "Market Price Alert",

      note:
        dashboard.marketPriceNote ||
        "Tomato price increased in your region",

      time:
        dashboard.fiveHoursAgo ||
        "5 hours ago",

      icon: <FaExclamationCircle />,
    },
  ];

  // -----------------------------------------------------
  // LOGOUT
  // -----------------------------------------------------

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // -----------------------------------------------------
  // UI
  // -----------------------------------------------------

  return (
    <div className="dashboard-shell">

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className="dashboard-sidebar">

        <div className="sidebar-logo">
          <FaSeedling />
          <span>KrishiSahay</span>
        </div>

        <nav className="sidebar-nav">

          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="sidebar-link"
            >
              <span className="sidebar-icon">
                {item.icon}
              </span>

              {item.label}
            </Link>
          ))}

        </nav>

        <div className="sidebar-footer">

          <Link
            to="/settings"
            className="sidebar-link"
          >
            <span className="sidebar-icon">
              <FaCog />
            </span>

            {dashboard.settings || common.settings || "Settings"}
          </Link>

          <button
            type="button"
            className="sidebar-link logout"
            onClick={handleLogout}
          >
            <span className="sidebar-icon">
              <FaSignOutAlt />
            </span>

            {dashboard.logout || common.logout || "Logout"}
          </button>

        </div>

      </aside>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main className="dashboard-main">

        {/* =================================================
            TOP BAR
        ================================================= */}

        <div className="dashboard-topbar">

          <div>

            <h1>
              {dashboard.welcome || "Welcome back"},{" "}
              {farmerName}! 👋
            </h1>

            <p>
              {dashboard.welcomeMessage ||
                "Here's what's happening with your farm today."}
            </p>

          </div>

          <div className="topbar-actions">

            <button
              type="button"
              className="icon-btn"
              aria-label={
                dashboard.notifications ||
                "Notifications"
              }
            >
              <FaBell />
            </button>

            <Link
              to="/profile"
              className="topbar-profile"
            >

              <div className="topbar-avatar">
                {farmerName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <strong>
                  {farmerName}
                </strong>

                <span>
                  {farmerState}
                </span>

              </div>

            </Link>

          </div>

        </div>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="summary-grid">

          {summaryCards.map((card) => (

            <Link
              key={card.title}
              to={card.to}
              className={`summary-card tone-${card.tone}`}
            >

              <div>

                <h3>
                  {card.title}
                </h3>

                <p>
                  {card.subtitle}
                </p>

              </div>

              <div className="summary-icon">
                {card.icon}
              </div>

            </Link>

          ))}

        </section>

        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <section className="dashboard-section">

          <h2>
            {dashboard.quickActions ||
              "Quick Actions"}
          </h2>

          <div className="quick-actions-grid">

            {quickActions.map((action) => (

              <Link
                key={action.label}
                to={action.to}
                className="quick-action-card"
              >

                <span className="quick-action-icon">
                  {action.icon}
                </span>

                <div>

                  <strong>
                    {action.label}
                  </strong>

                  <p>
                    {action.note}
                  </p>

                </div>

              </Link>

            ))}

          </div>

        </section>

        {/* =================================================
            RECENT + UPDATES
        ================================================= */}

        <section className="dashboard-columns">

          {/* RECENT AI CONVERSATIONS */}

          <div className="dashboard-panel">

            <h2>
              {dashboard.recentConversations ||
                "Recent AI Conversations"}
            </h2>

            <ul className="activity-list">

              {recentConversations.map((item) => (

                <li key={item.title}>

                  <span className="activity-icon">
                    {item.icon}
                  </span>

                  <div className="activity-text">

                    <strong>
                      {item.title}
                    </strong>

                    <p>
                      {item.note}
                    </p>

                  </div>

                  <span className="activity-time">
                    {item.time}
                  </span>

                </li>

              ))}

            </ul>

          </div>

          {/* IMPORTANT UPDATES */}

          <div className="dashboard-panel">

            <h2>
              {dashboard.importantUpdates ||
                "Important Updates"}
            </h2>

            <ul className="activity-list">

              {importantUpdates.map((item) => (

                <li key={item.title}>

                  <span className="activity-icon update">
                    {item.icon}
                  </span>

                  <div className="activity-text">

                    <strong>
                      {item.title}
                    </strong>

                    <p>
                      {item.note}
                    </p>

                  </div>

                  <span className="activity-time">
                    {item.time}
                  </span>

                </li>

              ))}

            </ul>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;