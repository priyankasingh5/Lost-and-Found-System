
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaSearch,
  FaBoxOpen,
  FaClipboardList,
  FaEnvelope,
  FaMapMarkedAlt,
  FaCog
} from "react-icons/fa";

export default function Sidebar() {
  const { t } = useTranslation();
  const location = useLocation();

  const menu = [
    { path: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
    { path: "/report-lost", label: "Report Lost Item", icon: FaSearch },
    { path: "/report-found", label: "Report Found Item", icon: FaBoxOpen },
    { path: "/my-reports", label: "My Reports", icon: FaClipboardList },
    { path: "/all-lost-items", label: "All Lost Items", icon: FaBoxOpen },
    { path: "/all-found-items", label: "All Found Items", icon: FaBoxOpen },
    { path: "/claims", label: "Messages / Claims", icon: FaEnvelope },
    { path: "/map", label: "Map", icon: FaMapMarkedAlt },
    { path: "/settings", label: "Settings", icon: FaCog },
  ];

  return (
    <div className="w-64 min-h-screen p-5 flex flex-col 
    bg-gradient-to-b bg-whitebg-white/70 dark:bg-slate-900/80 backdrop-blur-xl via-indigo-950 to-slate-900 
    border-r border-white/10 ">

      {/* LOGO */}
      <h1 className="text-xl font-bold mb-10 
      bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
        Lost & Found
      </h1>

      {/* MENU */}
      <ul className="space-y-3 flex-1">

        {menu.map((item, i) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <li key={i}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300
                ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white shadow-md"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={16} />
                <span className="text-sm">{t(item.label)}</span>
              </Link>
            </li>
          );
        })}

      </ul>

      {/* FOOTER */}
      <div className="mt-6 text-xs text-gray-400 text-center">
        © 2026 Campus
      </div>

    </div>
  );
}