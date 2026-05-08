import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar1 from "../components/Navbar1";
import Sidebar from "../components/Sidebar";

export default function MyReports() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("All");
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);

  // ✅ FETCH

  useEffect(() => {
    fetchItems();

    const interval = setInterval(() => {
      fetchItems();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch("http://localhost:8989/api/reports");
      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    const res = await fetch(`http://localhost:8989/api/reports/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setReports((prev) => prev.filter((r) => r.id !== id));
    }
  };

  // ✅ FILTER + SEARCH
const filteredReports = reports.filter((item) => {
  if (item.type !== "LOST") return false;   // 👈 IMPORTANT

  const matchSearch = item.title
    ?.toLowerCase()
    .includes(search.toLowerCase());

  if (filter === "All") return matchSearch;
  if (filter === "PENDING") return matchSearch && item.status === "PENDING";
  if (filter === "RESOLVED") return matchSearch && item.status === "RESOLVED";

  return matchSearch;
});
  const markAsResolved = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:8989/api/reports/resolve/${id}`,
        { method: "PUT" },
      );

      if (!res.ok) throw new Error("Failed");

      const updated = await res.json();

      // 🔥 UI update immediately
      setReports((prev) =>
        prev.map((item) => (item.id === id ? updated : item)),
      );
    } catch (err) {
      console.log(err);
    }
  };
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(
        `http://localhost:8989/api/reports/${id}/status?status=${status}`,
        {
          method: "PUT",
        },
      );

      if (!res.ok) throw new Error("Failed");

      const updatedItem = await res.json();

      // ✅ UI update (IMPORTANT)
      setReports((prev) =>
        prev.map((item) => (item.id === id ? updatedItem : item)),
      );
    } catch (err) {
      console.log(err);
      alert("❌ Status update failed");
    }
  };
  return (
    <div className="flex bg-[#020617] text-white min-h-screen">
      {/* SIDEBAR */}
      <Sidebar />

      <div className="flex-1">
        <Navbar1 />

        <div className="p-6">
          {/* 🔥 SEARCH + FILTER */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
            {/* SEARCH */}
            <input
              type="text"
              placeholder="Search item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="p-3 bg-gray-800 rounded-lg w-full md:w-[40%]"
            />

            {/* FILTER */}
            <div className="flex gap-2 flex-wrap">
              {["All", "PENDING", "RESOLVED"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded ${
                    filter === f
                      ? "bg-blue-600"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto rounded-xl border border-gray-700">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-800 text-gray-300">
                <tr>
                  <th className="px-4 py-3 w-[15%]">Title</th>
                  <th className="px-4 py-3 w-[12%]">Category</th>
                  <th className="px-4 py-3 w-[10%] text-center">Type</th>
                  <th className="px-4 py-3 w-[25%]">Location</th>
                  <th className="px-4 py-3 w-[10%] text-center">Date</th>
                  <th className="px-4 py-3 w-[10%] text-center">Status</th>
                  <th className="px-4 py-3 w-[18%] text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredReports.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-700 hover:bg-gray-800 transition"
                  >
                    <td className="px-4 py-3">{item.title}</td>
                    <td className="px-4 py-3">{item.category}</td>
                    <td className="px-4 py-3 text-center">{item.type}</td>

                    {/* 🔥 FIX overflow */}
                    <td className="px-4 py-3 truncate max-w-[250px]">
                      {item.location}
                    </td>

                    <td className="px-4 py-3 text-center">{item.date}</td>

                    <td className="px-4 py-3 text-center font-semibold">
                      <span
                        className={
                          item.status === "RESOLVED"
                            ? "text-green-400"
                            : item.status === "MATCHED"
                              ? "text-blue-400"
                              : "text-yellow-400"
                        }
                      >
                        {item.status === "MATCHED" ? "READY" : item.status}
                      </span>
                    </td>

                    {/* 🔥 FIX BUTTON ALIGNMENT */}
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2 flex-nowrap">
                        <button
                          onClick={() => setSelectedReport(item)}
                          className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-xs"
                        >
                          View
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-xs whitespace-nowrap"
                        >
                          Delete
                        </button>

                        {item.status === "MATCHED" && !item.claimed && (
                          <button
                            onClick={() => navigate(`/claim/${item.id}`)}
                            className="bg-purple-500 px-3 py-1 rounded text-xs"
                          >
                            Claim
                          </button>
                        )}

                        {/* 🔥 RETURN BUTTON */}
                        {/* {item.status === "MATCHED" && item.type === "LOST" && ( */}
                        {item.status === "MATCHED" && item.claimed && (
                          <button
                            onClick={() => markAsResolved(item.id)}
                            className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-xs"
                          >
                            Return
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ✅ MODAL (INSIDE MAIN RETURN) */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl w-[400px]">
            <h2 className="text-xl font-bold mb-2">{selectedReport.title}</h2>

            {selectedReport.image && (
              <img
                src={selectedReport.image}
                className="w-full h-40 object-cover rounded mb-3"
              />
            )}

            <p>{selectedReport.description || "No description"}</p>
            <p>{selectedReport.location}</p>
            <p>{selectedReport.date}</p>

            <button
              onClick={() => setSelectedReport(null)}
              className="mt-4 bg-gray-700 px-4 py-2 rounded w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
