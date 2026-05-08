import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar1";

export default function AllLostItems() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8989/api/reports")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA:", data);
        setItems(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="flex bg-[#020617] min-h-screen text-white">
      {/* ✅ Sidebar */}
      <Sidebar />

      {/* ✅ Main Content */}
      <div className="flex-1 flex flex-col">
        {/* ✅ Navbar */}
        <Navbar />

        {/* ✅ Page Content */}
        <div className="p-6">
          {/* HEADER */}
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            Lost Items
          </h2>

          {/* EMPTY */}
          {items.length === 0 ? (
            <p className="text-gray-400 text-center mt-20">
              No lost items found 😔
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {items
                .filter((item) => item.type === "LOST")
                .map((item) => (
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
                      <h3 className="text-lg font-semibold text-white">
                        {item.title || "Lost Item"}
                      </h3>

                      <p className="text-sm text-gray-400 mt-1">
                        📍 {item.location || "Unknown"}
                      </p>

                      <p className="text-sm text-gray-400">
                        📅 {item.date || "No date"}
                      </p>

                      <span className="inline-block mt-2 text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
                        LOST
                      </span>

                      <button
                        onClick={() => navigate(`/claim/${item.id}`)}
                        className="mt-4 w-full bg-gradient-to-r from-blue-500 to-cyan-500 py-2 rounded-xl font-semibold hover:scale-105 transition"
                      >
                        Claim Item
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
