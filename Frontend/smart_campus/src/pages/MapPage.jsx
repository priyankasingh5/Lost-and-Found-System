import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar1";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";

// Fix marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Icons
const lostIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32],
});
const foundIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32],
});

// Fly
function FlyTo({ pos }) {
  const map = useMap();
  if (pos) map.flyTo(pos, 15);
  return null;
}

// Click map
function MapClick({ setFocus }) {
  useMapEvents({
    click(e) {
      setFocus([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

export default function MapPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [focus, setFocus] = useState(null);
  const [userLoc, setUserLoc] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // ✅ FETCH DATA
  useEffect(() => {
    fetch("http://localhost:8989/api/reports")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA:", data);
        setItems(Array.isArray(data) ? data : data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // ✅ AUTO USER LOCATION
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const coords = [pos.coords.latitude, pos.coords.longitude];
      setUserLoc(coords);
    });
  }, []);

  // ✅ FILTER
  const filtered = items.filter((item) => {
    if (filter !== "ALL" && item.type?.toUpperCase() !== filter)
      return false;
    if (search && !item.title?.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  // ✅ PARSE LOCATION (STRONG)
  const getCoords = (item) => {
    if (item.location?.includes(",")) {
      const [lat, lng] = item.location.split(",").map(Number);
      if (!isNaN(lat) && !isNaN(lng)) return [lat, lng];
    }
    if (item.latitude && item.longitude) {
      return [Number(item.latitude), Number(item.longitude)];
    }
    return null;
  };

  // ✅ SEARCH
  const handleSearch = async () => {
    const found = items.find((i) =>
      i.title?.toLowerCase().includes(search.toLowerCase())
    );
    if (found) {
      const coords = getCoords(found);
      if (coords) return setFocus(coords);
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${search}`
    );
    const data = await res.json();
    if (data.length > 0) {
      setFocus([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
    }
  };

  const btn = (t) =>
    `px-3 py-1 rounded ${
      filter === t ? "bg-yellow-400 text-black" : "bg-gray-700"
    }`;

  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-4">
          {/* CONTROLS */}
          <div className="flex gap-2 mb-3 flex-wrap">
            <input
              className="p-2 bg-gray-800 rounded"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
            />

            <button onClick={handleSearch} className="bg-blue-600 px-3 rounded">
              Search
            </button>

            <button onClick={() => setFilter("ALL")} className={btn("ALL")}>
              All
            </button>
            <button onClick={() => setFilter("LOST")} className={btn("LOST")}>
              Lost
            </button>
            <button onClick={() => setFilter("FOUND")} className={btn("FOUND")}>
              Found
            </button>

            <button
              onClick={() => userLoc && setFocus(userLoc)}
              className="bg-green-600 px-3 rounded"
            >
              My Location
            </button>
          </div>

          {/* STATUS */}
          {loading && <p>Loading data...</p>}
          {!loading && filtered.length === 0 && (
            <p>No items found ❌</p>
          )}

          {/* MAP */}
          <MapContainer
            center={[28.6139, 77.209]}
            zoom={13}
            style={{ height: "75vh" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            <MapClick setFocus={setFocus} />
            <FlyTo pos={focus} />

            {/* USER */}
            {userLoc && (
              <Marker position={userLoc}>
                <Popup>You are here 📍</Popup>
              </Marker>
            )}

            {/* ITEMS */}
            {filtered.map((item) => {
              const coords = getCoords(item);
              if (!coords) return null;

              return (
                <Marker
                  key={item.id}
                  position={coords}
                  icon={
                    item.type?.toUpperCase() === "LOST"
                      ? lostIcon
                      : foundIcon
                  }
                >
                  <Popup>
                    <div className="text-black w-48">
                      <img
                        src={
                          item.image
                            ? `http://localhost:8989/uploads/${item.image}`
                            : "https://via.placeholder.com/150"
                        }
                        className="w-full h-24 object-cover rounded"
                      />
                      <h3 className="font-bold">{item.title}</h3>

                      <button
                        onClick={() => navigate(`/claim/${item.id}`)}
                        className="bg-blue-500 w-full mt-2 text-white rounded"
                      >
                        Claim
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}