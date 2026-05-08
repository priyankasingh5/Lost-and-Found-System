import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar1 from "../components/Navbar1";
import Sidebar from "../components/Sidebar";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function ReportLost() {
  const navigate = useNavigate();

  const [position, setPosition] = useState([28.6139, 77.209]);
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "Electronics",
    description: "",
    location: "",
    date: "",
    time: "",
  });

  // 📍 Map click
  function LocationPicker() {
    useMapEvents({
      async click(e) {
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        setPosition([lat, lng]);

        try {
          // 🔥 Reverse Geocoding API
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
          );

          const data = await res.json();

          const placeName = data.display_name || `${lat}, ${lng}`;

          // ✅ Form me place name set karo
          setForm((prev) => ({
            ...prev,
            location: placeName,
          }));
        } catch (err) {
          console.log("Error fetching location:", err);

          // fallback
          setForm((prev) => ({
            ...prev,
            location: `${lat},${lng}`,
          }));
        }
      },
    });

    return <Marker position={position} />;
  }

  // 📸 Image upload
  const handleImage = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  // 🚀 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.location || !file) {
      alert("❌ Please fill all required fields + image");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("title", form.name);
      formData.append("category", form.category);
      formData.append("type", "LOST");
      formData.append("location", form.location); // ✅ FIXED
      formData.append("date", form.date);
      formData.append("file", file); // ✅ VERY IMPORTANT
  formData.append("description", form.description);
formData.append("time", form.time);
      console.log([...formData.entries()]); // debug

      const res = await fetch("http://localhost:8989/api/reports", {
        method: "POST",
        body: formData,
      });

      const text = await res.text();
      console.log("RESPONSE 👉", text);

      if (res.ok) {
        alert("✅ Report Added Successfully");
        navigate("/my-reports");
      } else {
        alert("❌ Failed: " + text);
      }
    } catch (err) {
      console.log(err);
      alert("❌ Server error");
    }
  };


  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      {/* Sidebar */}
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar1 />

        <div className="flex justify-center p-6">
          <div className="w-full max-w-6xl flex gap-6">
            {/* LEFT PANEL */}
            <div className="w-1/3 hidden md:flex">
              <div className="w-full rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 p-8">
                <h1 className="text-3xl font-bold mb-4">Report Lost Item</h1>
                <p>Submit accurate details to increase recovery chances.</p>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full md:w-2/3 bg-slate-900 p-6 rounded-2xl">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <input
                  placeholder="Item Name"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                        form.category === cat ? "bg-blue-500" : "bg-gray-700"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Description */}
                <textarea
                  placeholder="Description"
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full p-3 bg-gray-800 rounded-lg"
                />

                {/* Location */}
                <input
                  value={form.location}
                  readOnly
                  placeholder="Click on map to select location"
                  className="w-full p-3 bg-gray-800 rounded-lg"
                />

                {/* Map */}
                <MapContainer
                  center={position}
                  zoom={13}
                  className="h-40 rounded-xl"
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <LocationPicker />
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

                {/* Image Upload */}
                <div className="border border-dashed p-4 rounded-xl text-center">
                  <input type="file" onChange={handleImage} />
                  {preview && (
                    <img
                      src={preview}
                      alt="preview"
                      className="mt-3 w-32 h-32 object-cover mx-auto rounded"
                    />
                  )}
                </div>

                {/* Submit */}
                <button className="w-full py-3 bg-blue-600 rounded-xl">
                  🚀 Submit Lost Report
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


