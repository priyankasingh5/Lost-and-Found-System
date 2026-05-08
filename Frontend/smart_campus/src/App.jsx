import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import { useEffect } from "react";
import "./i18n";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Claims from "./pages/Claims";
import Settings from "./pages/Settings";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import MapPage from "./pages/MapPage";
import MyReports from "./pages/MyReports";
import AllLostItems from "./pages/AllLostItems";
import AllFoundItems from "./pages/AllFoundItems";

// Components
import ClaimForm from "./components/ClaimForm";
import Layout from "./components/Layout";
import Notifications from "./components/Notifications";
function App() {
    useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang) i18n.changeLanguage(savedLang);
  }, []);
  return (
    <Router>
      <div className="bg-[#020617] text-white min-h-screen">
        

        <div className="flex">

  

          <div className="flex-1 p-4">
            <Routes>

              {/* 🌐 Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* 🔐 Protected Routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/layout" element={<Layout />} />

              {/* 📤 Reports */}
              <Route path="/report-lost" element={<ReportLost />} />
              <Route path="/report-found" element={<ReportFound />} />
              <Route path="/my-reports" element={<MyReports />} />
              <Route path="/all-lost-items" element={<AllLostItems/>} />
              <Route path="/all-found-items" element={<AllFoundItems/>} />
      
              {/* 👤 User */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/claims" element={<Claims/>} />
              <Route path="/claim/:id" element={<ClaimForm />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/notifications" element={<Notifications />} />

              {/* 🗺 Map */}
              <Route path="/map" element={<MapPage />} />

              {/* ❌ 404 */}
              <Route path="*" element={
                <h1 className="text-center text-2xl mt-10">404 Not Found</h1>
              } />

            </Routes>
          </div>

        </div>
      </div>
    </Router>
  );
}

export default App;