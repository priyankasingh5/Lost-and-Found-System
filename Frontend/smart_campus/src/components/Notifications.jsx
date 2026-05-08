import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar1 from "../components/Navbar1";

export default function Notifications() {
  const BASE_URL = "http://localhost:8989";

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const userId = "123";

  // 🔥 FETCH
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/notifications?userId=${userId}`
      );
      setNotifications(res.data);
    } catch (err) {
      console.log("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
  fetchNotifications();

  const interval = setInterval(() => {
    fetchNotifications();   // 🔥 auto refresh
  }, 3000); // 3 sec

  return () => clearInterval(interval);
}, []);

  // 🔥 ADD NOTIFICATION
  const addNotification = async () => {
    try {
      await axios.post(`${BASE_URL}/api/notifications`, {
        message: "Test notification 🚀",
        type: "alert",
        userId: userId,
      });

      fetchNotifications(); // 🔥 REFRESH
    } catch (err) {
      console.log("Add error:", err);
    }
  };

  // 🔥 MARK AS READ
  const markAsRead = async (id) => {
    try {
      await axios.put(`${BASE_URL}/api/notifications/${id}/read`);

      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id ? { ...n, readStatus: true } : n
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 DELETE
  const deleteNotification = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/notifications/${id}`);

      setNotifications((prev) =>
        prev.filter((n) => n.id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 FILTER
  const filteredNotifications =
    filter === "all"
      ? notifications
      : filter === "unread"
      ? notifications.filter((n) => !n.readStatus)
      : notifications.filter((n) => n.type === filter);

  const unreadCount = notifications.filter((n) => !n.readStatus).length;

  return (
    <div className="flex bg-[#b0b8db] min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Navbar1 />

        <div className="p-6">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">
              🔔 Notifications ({unreadCount})
            </h2>

            <div className="flex gap-3">

              {/* 🔥 ADD BUTTON */}
              <button
                onClick={addNotification}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                + Add
              </button>

              <select
                className="border px-3 py-2 rounded bg-white text-black"
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="claim">Claims</option>
                <option value="approved">Approved</option>
                <option value="alert">Alerts</option>
              </select>
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <p className="text-gray-700">Loading...</p>
          )}

          {/* LIST */}
          <div className="space-y-4">
            {!loading && filteredNotifications.length === 0 && (
              <div className="bg-white text-gray-800 p-6 rounded shadow text-center">
                No notifications found 🚫
              </div>
            )}

            {filteredNotifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-lg shadow flex justify-between items-center ${
                  n.readStatus
                    ? "bg-gray-100"
                    : "bg-blue-50 border-l-4 border-blue-500"
                }`}
              >
                <div>
                  <p className="font-medium">{n.message}</p>
                  <span className="text-sm text-gray-500">
                    {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="flex gap-3">

                  {!n.readStatus && (
                    <button
                      onClick={() => markAsRead(n.id)}
                      className="text-green-600 text-sm"
                    >
                      ✔ Read
                    </button>
                  )}

                  <button
                    onClick={() => deleteNotification(n.id)}
                    className="text-red-500 text-sm"
                  >
                    🗑 Delete
                  </button>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}