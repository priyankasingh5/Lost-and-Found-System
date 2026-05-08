// import { useTranslation } from "react-i18next";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../components/Sidebar";
// import Navbar from "../components/Navbar1";
// import ChartsSection from "../components/ChartsSection";

// export default function Dashboard() {
//   const { t } = useTranslation();
//   const navigate = useNavigate();

//   const [stats, setStats] = useState({
//     lost: 0,
//     found: 0,
//     pending: 0,
//     resolved: 0,
//   });

//   const [monthlyData, setMonthlyData] = useState([]);
//   const [activities, setActivities] = useState([]);

//   // ✅ SINGLE useEffect (IMPORTANT FIX)
//   useEffect(() => {
//     // 🔹 STATS
//     fetch("http://localhost:8989/api/dashboard/stats")
//       .then((res) => res.json())
//       .then((data) => setStats(data))
//       .catch(() => console.log("Stats error"));

//     // 🔹 ACTIVITY
// fetch("http://localhost:8989/api/dashboard/activity")
//   .then(res => res.json())
//   .then(data => {
//     console.log("Activity API:", data); // ✅ yahin likho

//     const list = Array.isArray(data) ? data : [];

//     const formatted = list.map(item => ({
//       title: item.title,
//       type: item.type,
//       time: item.time
//     }));

//     setActivities(formatted);
//   })
//   .catch(() => setActivities([]));

//     // 🔹 MONTHLY
//     fetch("http://localhost:8989/api/dashboard/monthly")
//       .then((res) => res.json())
//       .then((data) => setMonthlyData(data))
//       .catch(() => console.log("Monthly error"));
//   }, []);

//   // ✅ TIME FORMAT FIX
//  function formatTime(time) {
//   if (!time) return "Recently";

//   const t = new Date(time);
//   if (isNaN(t)) return "Recently";

//   const diff = Math.floor((new Date() - t) / 1000);

//   if (diff < 60) return "Just now";
//   if (diff < 3600) return Math.floor(diff / 60) + " min ago";
//   if (diff < 86400) return Math.floor(diff / 3600) + " hrs ago";
//   return Math.floor(diff / 86400) + " days ago";
// }

//   return (
//     <div className="flex min-h-screen">
//       <Sidebar />

//       <div className="flex-1 p-6 space-y-6">
//         <Navbar />

//         <div className="max-w-7xl mx-auto space-y-6">
//           {/* STATS */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             <Card
//               title="Lost Items"
//               value={stats.lost}
//               gradient="from-red-500 to-pink-500"
//               onClick={() => navigate("/all-lost-items")}
//             />
//             <Card
//               title="Found Items"
//               value={stats.found}
//               gradient="from-green-500 to-emerald-500"
//               onClick={() => navigate("/all-found-items")}
//             />
//             <Card
//               title="Pending"
//               value={stats.pending}
//               gradient="from-yellow-400 to-orange-500"
//               onClick={() => navigate("/pending-items")}
//             />
//             <Card
//               title="Resolved"
//               value={stats.resolved}
//               gradient="from-blue-500 to-cyan-500"
//               onClick={() => navigate("/resolved-items")}
//             />
//           </div>

//           {/* CHARTS */}
//           <div className="bg-white/5 backdrop-blur-xl p-4 rounded-2xl">
//             <ChartsSection stats={stats} monthlyData={monthlyData} />
//           </div>

//           {/* ACTIONS */}
//           <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
//             <ActionBtn
//               label="+ Report Lost Item"
//               onClick={() => navigate("/report-lost")}
//             />
//             <ActionBtn
//               label="+ Report Found Item"
//               onClick={() => navigate("/report-found")}
//             />
//             <ActionBtn
//               label="View Claims"
//               onClick={() => navigate("/claims")}
//             />
//             <ActionBtn
//               label="Search Items"
//               onClick={() => navigate("/search")}
//             />
//           </div>

//           {/* RECENT ACTIVITY */}
//           <div className="bg-white/5 backdrop-blur-lg p-5 rounded-2xl">
//             <h2 className="text-lg font-semibold mb-4">Recent Activities</h2>

//             {activities.length === 0 ? (
//               <p className="text-gray-400">No recent activity</p>
//             ) : (
//               activities.map((a, i) => (
//                 <div
//                   key={i}
//                   className="flex items-center justify-between mb-3 p-3 rounded-lg hover:bg-white/10 transition"
//                 >
//                   <div className="flex items-center gap-3">
//                     <span
//                       className={`w-2 h-2 rounded-full ${
//                         a.type === "LOST"
//                           ? "bg-red-500"
//                           : a.type === "FOUND"
//                             ? "bg-green-500"
//                             : a.type === "CLAIM"
//                               ? "bg-blue-400"
//                               : "bg-yellow-400"
//                       }`}
//                     ></span>

//                     <span className="text-gray-200">
//                       {a.title}
//                       <span className="text-xs text-gray-400 ml-2">
//                         ({a.type})
//                       </span>
//                     </span>
//                   </div>

//                   <span className="text-xs text-gray-400">
//                     {formatTime(a.time)}
//                   </span>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // CARD
// function Card({ title, value, gradient, onClick }) {
//   return (
//     <div
//       onClick={onClick}
//       className={`p-5 rounded-2xl shadow-lg text-white bg-gradient-to-r ${gradient}
//       cursor-pointer hover:scale-105 transition duration-300`}
//     >
//       <h3 className="text-sm opacity-80">{title}</h3>
//       <p className="text-3xl font-bold mt-2">{value}</p>
//     </div>
//   );
// }

// // BUTTON
// function ActionBtn({ label, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className="bg-gradient-to-r from-blue-500 to-cyan-500 py-3 rounded-xl hover:scale-105 transition font-semibold"
//     >
//       {label}
//     </button>
//   );
// }

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar1";
import ChartsSection from "../components/ChartsSection";

export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    lost: 0,
    found: 0,
    pending: 0,
    resolved: 0,
  });

  const [monthlyData, setMonthlyData] = useState([]);
  const [activities, setActivities] = useState([]);

  // 🔥 ALL FETCH IN ONE FUNCTION
  const fetchData = () => {
    // ✅ STATS
    fetch("http://localhost:8989/api/dashboard/stats")
      .then((res) => res.json())
      .then(setStats)
      .catch(() => console.log("Stats error"));

    // ✅ ACTIVITY
    fetch("http://localhost:8989/api/dashboard/activity")
      .then((res) => res.json())
      .then((data) => {
        console.log("Activity API:", data);

        setActivities(
          (data || []).map((item) => ({
            title: item.title,
            type: item.type,
            time: item.time,
          })),
        );
      })
      .catch(() => setActivities([]));

    // ✅ MONTHLY
    fetch("http://localhost:8989/api/dashboard/monthly")
      .then((res) => res.json())
      .then(setMonthlyData)
      .catch(() => console.log("Monthly error"));
  };

  // 🔥 AUTO LOAD + AUTO REFRESH
  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ TIME FORMAT
  function formatTime(time) {
    if (!time) return "Recently";

    const t = new Date(time.split(".")[0]); // 🔥 fix nano seconds
    if (isNaN(t)) return "Recently";

    const diff = Math.floor((new Date() - t) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return Math.floor(diff / 60) + " min ago";
    if (diff < 86400) return Math.floor(diff / 3600) + " hrs ago";
    return Math.floor(diff / 86400) + " days ago";
  }

  return (
    <div
      className="flex min-h-screen 
bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 
dark:bg-gradient-to-br dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 
text-black dark:text-white transition-all duration-300"
    >
      <Sidebar />

      <div className="flex-1 p-6 space-y-6">
        <Navbar />

        <div className="max-w-7xl mx-auto space-y-6">
          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card
              title="Lost Items"
              value={stats.lost}
              gradient="from-red-500 to-pink-500"
              onClick={() => navigate("/all-lost-items")}
            />
            <Card
              title="Found Items"
              value={stats.found}
              gradient="from-green-500 to-emerald-500"
              onClick={() => navigate("/all-found-items")}
            />
            <Card
              title="Pending"
              value={stats.pending}
              gradient="from-yellow-400 to-orange-500"
            />
            <Card
              title="Resolved"
              value={stats.resolved}
              gradient="from-blue-500 to-cyan-500"
            />
          </div>

          {/* CHARTS */}
          <div className="bg-white/60  shadow-lg p-4 rounded-2xl">
            <ChartsSection stats={stats} monthlyData={monthlyData} />
          </div>

          {/* ACTIONS */}
          <div className="grid grid-cols-2 gap-4">
            <ActionBtn
              label="+ Report Lost Item"
              onClick={() => navigate("/report-lost")}
            />
            <ActionBtn
              label="+ Report Found Item"
              onClick={() => navigate("/report-found")}
            />
            <ActionBtn
              label="View Claims"
              onClick={() => navigate("/claims")}
            />
            <ActionBtn
              label="Search Items"
              onClick={() => navigate("/search")}
            />
          </div>

          {/* ACTIVITY */}
          <div
            className="
bg-white dark:bg-white/5 
border border-gray-200 dark:border-white/10 
shadow-md dark:shadow-none 
p-5 rounded-2xl transition
"
          >
            <h2 className="text-lg font-semibold mb-4">Recent Activities</h2>

            {activities.length === 0 ? (
              <p className="text-gray-400">No recent activity</p>
            ) : (
              activities.map((a, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center mb-3 p-3 rounded-lg hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        a.type === "LOST"
                          ? "bg-red-500"
                          : a.type === "FOUND"
                            ? "bg-green-500"
                            : "bg-yellow-400"
                      }`}
                    />
                    <span>
                      {a.title} ({a.type})
                    </span>
                  </div>

                  <span className="text-xs text-gray-400">
                    {formatTime(a.time)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// CARD
function Card({ title, value, gradient, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`p-5 rounded-2xl text-white bg-gradient-to-r ${gradient}
      cursor-pointer hover:scale-105 transition`}
    >
      <h3 className="text-sm opacity-80">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

// BUTTON
function ActionBtn({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-r from-blue-500 to-cyan-500 py-3 rounded-xl hover:scale-105 transition font-semibold"
    >
      {label}
    </button>
  );
}
