import {
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(true);

  // 🔥 TITLE
  const getTitle = () => {
    const path = location.pathname;

    if (path.includes("dashboard")) return "Dashboard";
    if (path.includes("report-lost")) return "Report Lost Item";
    if (path.includes("report-found")) return "Report Found Item";
    if (path.includes("claims")) return "Claims";
    if (path.includes("search")) return "Search Items";
    if (path.includes("profile")) return "Profile";

    return "Campus Lost & Found";
  };

  // ✅ APPLY THEME (TAILWIND WAY)
 const applyTheme = (mode) => {
  const root = document.documentElement;

  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
};

  // LOAD THEME
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    setDarkMode(saved === "dark");
    applyTheme(saved);
  }, []);

  // ✅ TOGGLE THEME
  const toggleTheme = () => {
    const newTheme = darkMode ? "light" : "dark";

    setDarkMode(!darkMode);
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  const handleLogout = () => {
    if (!window.confirm("Logout?")) return;
    localStorage.clear();
    navigate("/login");
  };

  return (
   <div className="sticky top-0 z-50 
bg-white/100 dark:bg-white/5 
backdrop-blur-xl 
border-b border-gray-200 dark:border-white/10 
shadow-sm transition">
      <div className="flex items-center justify-between px-6 py-3">

        {/* TITLE */}
        <h1 className="text-lg md:text-xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {getTitle()}
        </h1>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* 🔥 THEME BUTTON */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* NOTIFICATION */}
          <button
            onClick={() => navigate("/notifications")}
            className="p-2 rounded-xl hover:bg-white/10 transition"
          >
            <FaBell />
          </button>

          {/* PROFILE */}
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 px-2 py-1 rounded-xl hover:bg-white/10 transition"
          >
            <FaUserCircle size={20} />
            <span className="hidden md:block">Profile</span>
          </button>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-xl text-white text-sm transition"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>
      </div>
    </div>
  );
}