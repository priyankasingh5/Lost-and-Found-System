import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar1";

export default function AllFoundItems() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8989/api/reports")
      .then((res) => res.json())
      .then((data) => {

        // 🔥 only FOUND items filter
        
        const foundItems = data.filter((item) => item.type === "FOUND");
        setItems(foundItems);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="flex bg-[#020617] min-h-screen text-white">
      {/* ✅ Sidebar */}
      <Sidebar />

      <div className="flex-1">
        {/* ✅ Navbar */}
        <Navbar />
         {/* HEADER */}
          <h2 className="text-3xl font-bold m-6 flex items-center gap-2">
            Found Items
          </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
            >
              {/* IMAGE */}
              <div className="h-40 w-full bg-gray-800">
                <img
                  src={
                    item.image
                      ? `http://localhost:8989/uploads/${item.image}`
                      : "https://via.placeholder.com/400"
                  }
                  alt="item"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">
                {/* TITLE */}
                <h3 className="text-lg font-semibold text-white">
                  {item.title || "Found Item"}
                </h3>

                {/* LOCATION */}
                <p className="text-sm text-gray-400 mt-1">
                  📍 {item.location || "Unknown"}
                </p>

                {/* DATE */}
                <p className="text-sm text-gray-400">
                  📅 {item.date || "No date"}
                </p>

                {/* STATUS */}
                <span className="inline-block mt-2 text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                  FOUND
                </span>

                {/* BUTTON */}
                <button
                  onClick={() => navigate(`/claim/${item.id}`)}
                  className="mt-4 w-full bg-gradient-to-r from-green-500 to-emerald-500 py-2 rounded-xl font-semibold hover:scale-105 transition"
                >
                  Claim Item
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
