// import { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar1 from "../components/Navbar1";
// import Sidebar from "../components/Sidebar";

// export default function Profile() {
//   const BASE_URL = "http://localhost:8989";
// const USER_ID = 1;
//   const [user, setUser] = useState({});
//   const [editMode, setEditMode] = useState(false);



//   // ✅ Fetch profile
//   useEffect(() => {
//     axios.get(`${BASE_URL}/api/user/${USER_ID}`)
//       .then(res => setUser(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   const handlePhoto = (e) => {
//   const file = e.target.files[0];
//   if (file) {
//     const url = URL.createObjectURL(file);
//     setUser({ ...user, photo: url });
//   }
// };

//   // ✅ Handle change
//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   // ✅ Save
//   const handleSave = async () => {
//     try {
//      await axios.put(`${BASE_URL}/api/user/${USER_ID}`, user)
//       alert("✅ Profile Updated");
//       setEditMode(false);
//     } catch {
//       alert("❌ Error updating");
//     }
//   };

//   return (
//     <div className="flex bg-gray-100 min-h-screen">
//       <Sidebar />

//       <div className="flex-1">
//         <Navbar1 />

//         {/* COVER */}
//        <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6">

//   <div className="max-w-5xl mx-auto">

//     {/* CARD */}
//     <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/30">

//       {/* TOP */}
//       <div className="flex items-center justify-between">

//         <div className="flex items-center gap-6">

//           {/* PROFILE IMAGE */}
//           <div className="relative">
//             <img
//               src={user.photo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
//               className="w-28 h-28 rounded-full border-4 border-white shadow-lg"
//             />
//             {editMode && (
//               <input
//                 type="file"
//                 className="absolute bottom-0 left-0 opacity-0 w-full h-full cursor-pointer"
//                 onChange={handlePhoto}
//               />
//             )}
//           </div>

//           {/* NAME */}
//           <div>
//             {editMode ? (
//               <input
//                 name="name"
//                 value={user.name || ""}
//                 onChange={handleChange}
//                 className="text-2xl font-bold bg-white/30 backdrop-blur p-2 rounded text-white outline-none"
//               />
//             ) : (
//               <h2 className="text-2xl font-bold text-white">
//                 {user.name}
//               </h2>
//             )}

//             <p className="text-white/70">@{user.username}</p>
//           </div>
//         </div>

//         {/* BUTTON */}
//         <button
//           onClick={() => setEditMode(!editMode)}
//           className="bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold shadow hover:scale-105 transition"
//         >
//           {editMode ? "Cancel" : "Edit"}
//         </button>
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-3 gap-4 mt-8 text-center text-white">
//         <div className="bg-white/20 p-4 rounded-lg">
//           <h3 className="text-xl font-bold">{user.lost || 0}</h3>
//           <p className="text-sm opacity-70">Lost</p>
//         </div>
//         <div className="bg-white/20 p-4 rounded-lg">
//           <h3 className="text-xl font-bold">{user.found || 0}</h3>
//           <p className="text-sm opacity-70">Found</p>
//         </div>
//         <div className="bg-white/20 p-4 rounded-lg">
//           <h3 className="text-xl font-bold">{user.claims || 0}</h3>
//           <p className="text-sm opacity-70">Claims</p>
//         </div>
//       </div>

//       {/* FORM */}
//       <div className="grid grid-cols-2 gap-4 mt-8">

//         <input
//           name="email"
//           value={user.email || ""}
//           onChange={handleChange}
//           disabled={!editMode}
//           className="p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none"
//           placeholder="Email"
//         />

//         <input
//           name="phone"
//           value={user.phone || ""}
//           onChange={handleChange}
//           disabled={!editMode}
//           className="p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none"
//           placeholder="Phone"
//         />
//       </div>

//       <textarea
//         name="bio"
//         value={user.bio || ""}
//         onChange={handleChange}
//         disabled={!editMode}
//         className="w-full mt-4 p-3 rounded-lg bg-white/30 text-white placeholder-white/70 outline-none"
//         placeholder="Write something about yourself..."
//       />

//       {/* SAVE BUTTON */}
//       {editMode && (
//         <button
//           onClick={handleSave}
//           className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow transition"
//         >
//           Save Changes
//         </button>
//       )}
//     </div>
//   </div>
// </div>
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar1 from "../components/Navbar1";

export default function Profile() {
  const BASE_URL = "http://localhost:8989";
  const USER_ID = 1;

  const [user, setUser] = useState({});
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    axios.get(`${BASE_URL}/api/user/${USER_ID}`)
      .then(res => setUser(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSave = () => {
    axios.put(`${BASE_URL}/api/user/${USER_ID}`, user)
      .then(() => {
        setEditMode(false);
        alert("Updated ✅");
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      <Sidebar />

      <div className="flex-1">
        <Navbar1 />

        <div className="p-6 flex justify-center">
          <div className="w-full max-w-4xl space-y-6">

            {/* HEADER */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 flex justify-between items-center shadow-xl">

              <div className="flex items-center gap-5">
                <div className="relative">
                 <img
  src={
    user.photo
      ? `http://localhost:8989/uploads/${user.photo}`
      : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  }
  className="w-24 h-24 rounded-full border-4 border-white object-cover"
/>

                  {editMode && (
                    <label className="absolute bottom-0 right-0 bg-white text-black p-2 rounded-full cursor-pointer">
                      ✏
                      <input type="file" hidden />
                    </label>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
                  <p className="text-white/70">{user.email}</p>
                </div>
              </div>

              <button
                onClick={() => setEditMode(!editMode)}
                className="bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold"
              >
                {editMode ? "Cancel" : "Edit"}
              </button>
            </div>

            {/* FORM */}
            <div className="bg-gray-800 rounded-2xl p-6 grid md:grid-cols-2 gap-4 shadow-lg">

              <input
                placeholder="First Name"
                value={user.firstName || ""}
                disabled={!editMode}
                onChange={(e)=>setUser({...user, firstName:e.target.value})}
                className="input"
              />

              <input
                placeholder="Last Name"
                value={user.lastName || ""}
                disabled={!editMode}
                onChange={(e)=>setUser({...user, lastName:e.target.value})}
                className="input"
              />

              <input
                placeholder="Username"
                value={user.username || ""}
                disabled={!editMode}
                onChange={(e)=>setUser({...user, username:e.target.value})}
                className="input"
              />

              <input
                placeholder="Email"
                value={user.email || ""}
                disabled
                className="input bg-gray-700 opacity-70"
              />

              <input
                placeholder="Phone"
                value={user.phone || ""}
                disabled={!editMode}
                onChange={(e)=>setUser({...user, phone:e.target.value})}
                className="input"
              />

              <input
                type="date"
                value={user.dob || ""}
                disabled={!editMode}
                onChange={(e)=>setUser({...user, dob:e.target.value})}
                className="input"
              />

              <select
                value={user.gender || ""}
                disabled={!editMode}
                onChange={(e)=>setUser({...user, gender:e.target.value})}
                className="input"
              >
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

            </div>

            {/* ACTIONS */}
            <div className="flex gap-4">

              <button className="flex-1 bg-blue-600 py-3 rounded-xl font-semibold hover:opacity-90">
                🔐 Change Password
              </button>

              {editMode && (
                <button
                  onClick={handleSave}
                  className="flex-1 bg-green-500 py-3 rounded-xl font-semibold hover:opacity-90"
                >
                  Save Changes
                </button>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* TAILWIND INPUT STYLE */}
      <style>
        {`
        .input {
          padding: 12px;
          border-radius: 10px;
          background: #1f2937;
          outline: none;
          width: 100%;
        }
        .input:focus {
          border: 1px solid #8b5cf6;
        }
        `}
      </style>
    </div>
  );
}