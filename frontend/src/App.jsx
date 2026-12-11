import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import Contact from "./pages/Contact";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import Advice from "./pages/Advice";
import History from "./pages/History";
import Weather from "./pages/Weather";
import Schemes from "./pages/Schemes";
import Disease from "./pages/Disease";
import Profile from "./pages/Profile";
import Market from "./pages/Market";
import CropRecommendation from "./pages/CropRecommendation";
import Settings from "./pages/Settings";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Public */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />


        {/* Protected */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/advice"
          element={
            <ProtectedRoute>
              <Advice />
            </ProtectedRoute>
          }
        />

        <Route
          path="/weather"
          element={
            <ProtectedRoute>
              <Weather />
            </ProtectedRoute>
          }
        />

        <Route
          path="/disease"
          element={
            <ProtectedRoute>
              <Disease />
            </ProtectedRoute>
          }
        />

        <Route
          path="/schemes"
          element={
            <ProtectedRoute>
              <Schemes />
            </ProtectedRoute>
          }
        />

        <Route
  path="/market"
  element={
    <ProtectedRoute>
      <Market />
    </ProtectedRoute>
  }
/>
<Route
    path="/crop-recommendation"
    element={<CropRecommendation />}
/>

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
    path="/settings"
    element={
        <ProtectedRoute>
            <Settings />
        </ProtectedRoute>
    }
/>

        

        <Route path="*" element={<h1>404 Page Not Found</h1>} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;