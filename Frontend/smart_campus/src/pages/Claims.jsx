import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

export default function Claims() {
  const { t } = useTranslation();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8989/api/claim")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch claims ❌");
        }
        return res.json();
      })
      .then((data) => {
        console.log("API DATA:", data); // 🔥 debug

        // ✅ ensure array
        if (Array.isArray(data)) {
          setClaims(data);
        } else {
          setClaims([]);
        }
      })
      .catch((err) => {
        console.log("Error fetching claims:", err);
        setClaims([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-[#020617] min-h-screen text-white p-6">
      <h2 className="text-2xl mb-6">📩 My Claims</h2>

      {/* 🔄 Loading */}
      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : claims.length === 0 ? (
        <p className="text-gray-400">No claims found</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {claims.map((c) => (
            <div
              key={c.id}
              className="bg-white text-black p-5 rounded-xl shadow"
            >
              <h3 className="font-bold text-lg mb-2">
                Claim ID: {c.id}
              </h3>

              <p><b>Name:</b> {c.name}</p>
              <p><b>Email:</b> {c.email}</p>
              <p><b>Phone:</b> {c.phone}</p>

              <p className="mt-2">
                <b>Reason:</b> {c.reason}
              </p>

              <p className="mt-2">
                <b>Message:</b> {c.message}
              </p>

              <p className="mt-2">
                <b>Report ID:</b> {c.reportId}</p>

              {/* ✅ STATUS */}
              <p
                className={`mt-3 font-bold ${
                  c.status === "PENDING"
                    ? "text-yellow-600"
                    : c.status === "APPROVED"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                Status: {c.status}
              </p>

              {/* 📅 DATE */}
              <p className="text-sm text-gray-500 mt-2">
                {c.createdAt
                  ? new Date(c.createdAt).toLocaleString()
                  : "No date"}
              </p>

              {/* 📎 FILE */}
              {c.filePath && (
                <a
                  href={`http://localhost:8989/uploads/${c.filePath}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline mt-2 block"
                >
                  View Proof
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}