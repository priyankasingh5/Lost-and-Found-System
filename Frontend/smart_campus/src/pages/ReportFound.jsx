import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar1 from "../components/Navbar1";
import Sidebar from "../components/Sidebar";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix marker
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

export default function ReportFound() {
  const navigate = useNavigate();

  const [position, setPosition] = useState([28.6139, 77.209]);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Electronics",
    description: "",
    location: "",
    date: "",
    time: "",
    userName: "",
    phone: "",
  });

  // 📍 Map click
  function LocationMarker() {
    useMapEvents({
      click: async (e) => {
        // ✅ IMPORTANT FIX
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        setPosition([lat, lng]);

        const locationName = await getLocationName(lat, lng);

        console.log("LOCATION 👉", locationName); // debug

        setForm((prev) => ({
          ...prev,
          location: locationName,
        }));
      },
    });

    return <Marker position={position} />;
  }

  // 📸 Image preview
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // 🚀 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.location) {
      alert("❌ Fill required fields");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("title", form.name);
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("location", form.location);
      formData.append("date", form.date);
      formData.append("time", form.time);
      formData.append("type", "FOUND");
      formData.append("status", "PENDING");

      // optional image
      if (preview) {
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput.files[0]) {
          formData.append("file", fileInput.files[0]);
        }
      }

      const res = await fetch("http://localhost:8989/api/reports", {
        method: "POST",
        body: formData,
      });

      const text = await res.text();

      if (res.ok) {
        alert("✅ Found item submitted");
        navigate("/my-reports");
      } else {
        alert("❌ Failed: " + text);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error saving data");
    }
  };

  const getLocationName = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
        {
          headers: {
            "User-Agent": "lost-found-app", // ✅ IMPORTANT
          },
        },
      );

      const data = await res.json();

      console.log("API DATA 👉", data);

      // 🔥 SAFE RETURN (IMPORTANT)
      if (data.address) {
        return (
          data.address.road ||
          data.address.neighbourhood ||
          data.address.suburb ||
          data.address.village ||
          data.address.city ||
          data.address.state ||
          data.display_name
        );
      }

      // fallback
      return data.display_name || `${lat}, ${lng}`;
    } catch (err) {
      console.log(err);
      return `${lat}, ${lng}`;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      {/* ✅ SIDEBAR */}
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar1 />

        <div className="p-6 flex gap-6">
          {/* LEFT PANEL */}
          <div className="w-1/3 bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-2xl hidden md:flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-4">Report Found Item</h1>
              <p className="text-sm opacity-90">
                Help others by reporting found items.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="w-full md:w-2/3 bg-slate-900 p-6 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Item Name"
                className="w-full p-3 bg-gray-800 rounded-lg"
              />

              {/* Category */}
              <div className="flex gap-2">
                {["Electronics", "Bags", "Docs", "Others"].map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setForm({ ...form, category: cat })}
                    className={`px-3 py-2 rounded ${
                      form.category === cat ? "bg-indigo-500" : "bg-gray-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Description */}
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Description"
                className="w-full p-3 bg-gray-800 rounded-lg"
              />

              {/* Location */}
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Type location OR click on map"
                className="w-full p-3 bg-gray-800 rounded-lg"
              />

              {/* Map */}
              <MapContainer
                center={position}
                zoom={13}
                className="h-40 rounded-xl"
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LocationMarker />
              </MapContainer>

              {/* Date Time */}
              <div className="flex gap-4">
                <input
                  type="date"
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full p-3 bg-gray-800 rounded-lg"
                />
                <input
                  type="time"
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full p-3 bg-gray-800 rounded-lg"
                />
              </div>

              {/* Image */}
              <input type="file" onChange={handleImage} />

              {preview && (
                <img
                  src={preview}
                  alt="preview"
                  className="w-32 h-32 rounded mt-2"
                />
              )}

              {/* Contact */}
              <div className="flex gap-4">
                <input
                  placeholder="Your Name"
                  onChange={(e) =>
                    setForm({ ...form, userName: e.target.value })
                  }
                  className="w-full p-3 bg-gray-800 rounded-lg"
                />
                <input
                  placeholder="Phone"
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full p-3 bg-gray-800 rounded-lg"
                />
              </div>

              <button className="w-full py-3 bg-indigo-600 rounded-xl">
                🚀 Submit Found Report
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
