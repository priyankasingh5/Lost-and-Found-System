import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar1 from "../components/Navbar1";
import Sidebar from "../components/Sidebar";

export default function Settings() {
  const { t, i18n } = useTranslation();
  const BASE_URL = "http://localhost:8989";

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    username: "",
    phone: "",
    bio: "",
    photo: "",
  });
  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };
  const [activeTab, setActiveTab] = useState("account");
  const [darkMode, setDarkMode] = useState(false);

  // ✅ FETCH PROFILE
  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/user/profile`)
      .then((res) => {
        const data = res.data;
        setProfile({
          name: data.name || "",
          email: data.email || "",
          username: data.username || data.name || "",
          phone: data.phone || "",
          bio: data.bio || "",
          photo: data.photo || "",
        });
      })
      .catch((err) => console.log(err));
  }, []);

  // ✅ IMAGE PREVIEW
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfile({ ...profile, photo: url });
    }
  };

  // ✅ SAVE PROFILE
  const handleSave = async () => {
    try {
      await axios.put(`${BASE_URL}/api/user/profile`, profile);
      alert("✅ Profile Updated");
    } catch {
      alert("❌ Error saving");
    }
  };

  // ✅ PASSWORD
  const handlePassword = () => {
    alert("🔐 Password Updated");
  };

  // ✅ THEME TOGGLE
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div
      className={
        darkMode
          ? "flex bg-gray-900 text-white min-h-screen"
          : "flex bg-[#b0b8db] min-h-screen"
      }
    >
      {/* SIDEBAR */}
      <Sidebar />

      <div className="flex-1">
        <Navbar1 />

        <div className="p-6">
          {/* 🔥 TABS */}
          <div className="flex gap-6 border-b mb-6">
            {["account", "security", "notifications", "interface"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize pb-2 transition ${
                    activeTab === tab
                      ? "border-b-2 border-purple-600 text-purple-600 font-semibold"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {tab}
                </button>
              ),
            )}
          </div>

          {/* ================= ACCOUNT ================= */}
          {activeTab === "account" && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
              <h2 className="font-semibold mb-4 text-lg">
                👤 Account Settings
              </h2>

              {/* IMAGE */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={
                    profile.photo ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  className="w-20 h-20 rounded-full border"
                />

                <input type="file" onChange={handlePhoto} />
              </div>

              {/* FORM */}
              <div className="grid grid-cols-2 gap-4">
                <input
                  className="border p-2 rounded"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  placeholder="Full Name"
                />

                <input
                  className="border p-2 rounded"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  placeholder="Email"
                />

                <input
                  className="border p-2 rounded"
                  value={profile.username}
                  onChange={(e) =>
                    setProfile({ ...profile, username: e.target.value })
                  }
                  placeholder="Username"
                />

                <input
                  className="border p-2 rounded"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                  placeholder="Phone"
                />
              </div>

              <textarea
                className="border p-2 rounded w-full mt-4"
                value={profile.bio}
                onChange={(e) =>
                  setProfile({ ...profile, bio: e.target.value })
                }
                placeholder="Bio"
              />

              <button
                onClick={handleSave}
                className="mt-5 bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
              >
                Save Changes
              </button>
            </div>
          )}

          {/* ================= SECURITY ================= */}
          {activeTab === "security" && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
              <h2 className="mb-4 font-semibold">🔐 Security</h2>

              <input
                className="border p-2 w-full mb-3 rounded"
                placeholder="New Password"
              />
              <input
                className="border p-2 w-full mb-3 rounded"
                placeholder="Confirm Password"
              />

              <button
                onClick={handlePassword}
                className="bg-purple-600 text-white px-5 py-2 rounded"
              >
                Change Password
              </button>
            </div>
          )}

          {/* ================= NOTIFICATIONS ================= */}
          {activeTab === "notifications" && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow text-black dark:text-white">
              <h2 className="mb-4 font-semibold">🔔 Notifications</h2>

              {["Lost Items", "Found Items", "Admin Messages"].map((item) => (
                <div key={item} className="flex justify-between mb-3">
                  <span>{item}</span>
                  <input type="checkbox" defaultChecked />
                </div>
              ))}
            </div>
          )}

          {/* ================= INTERFACE ================= */}
          {activeTab === "interface" && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow text-gray-800 dark:text-gray-200">
              <h2 className="mb-4 font-semibold text-lg">
                🎨 {t("interface")}
              </h2>

              {/* THEME */}
              <div className="flex justify-between items-center mb-6">
                <span>{t("darkMode")}</span>
                <button
                  onClick={toggleTheme}
                  className="bg-gray-300 dark:bg-gray-700 px-4 py-1 rounded"
                >
                  {darkMode ? t("on") + " 🌙" : t("off") + " ☀️"}
                </button>
              </div>

              {/* LANGUAGE */}
              <div className="flex justify-between items-center">
                <span>{t("language")}</span>

                <select
                  value={i18n.language}
                  onChange={(e) => i18n.changeLanguage(e.target.value)}
                  className="border px-3 py-2 rounded bg-white dark:bg-gray-700"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
