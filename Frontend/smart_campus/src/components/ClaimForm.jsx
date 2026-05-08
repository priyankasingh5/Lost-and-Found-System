import { useTranslation } from "react-i18next";
import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ClaimForm() {
  const { t } = useTranslation();
  const fileRef = useRef();
  const { id } = useParams();
  console.log("ID:", id);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 GENERATE OTP
  const sendOtp = () => {
    if (!email) {
      alert("Enter email first ⚠️");
      return;
    }

    const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otpCode);
    alert("OTP: " + otpCode);
  };

  // ✅ VALIDATION FUNCTION
  const validateForm = () => {
    if (!name || !phone || !email || !reason || !message) {
      alert("Please fill all fields ⚠️");
      return false;
    }

    if (!fileRef.current.files[0]) {
      alert("Please upload proof file ⚠️");
      return false;
    }

    if (otp !== generatedOtp) {
      alert("Invalid OTP ❌");
      return false;
    }

    return true;
  };

  // ✅ SUBMIT
 const handleSubmit = async () => {
  if (!name || !phone || !email || !reason || !message) {
    alert("Fill all fields ❌");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Enter valid phone ❌");
    return;
  }

  if (!email.includes("@")) {
    alert("Invalid email ❌");
    return;
  }

  const file = fileRef.current.files[0];

  if (!file) {
    alert("Upload file ❌");
    return;
  }

  if (!generatedOtp) {
    alert("Generate OTP first ⚠️");
    return;
  }

  if (otp !== generatedOtp) {
    alert("Invalid OTP ❌");
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();
    formData.append("reportId", id);
    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("reason", reason);
    formData.append("message", message);
    formData.append("file", file);

    const res = await fetch("http://localhost:8989/api/claim", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(err);
    }

    alert("✅ Claim submitted! Check My Reports.");

    navigate("/my-reports"); // ✅ FIXED

  } catch (err) {
    console.log(err);
    alert("Error: " + err.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="bg-[#020617] min-h-screen text-white p-6">
      <h2 className="text-2xl mb-6">Claim Item (ID: {id})</h2>

      <div className="max-w-3xl mx-auto bg-white text-black p-6 rounded-xl">
        {/* USER DETAILS */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">👤 Your Details</h3>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
              className="border p-3 rounded"
            />

            <input
              placeholder="Phone"
              onChange={(e) => setPhone(e.target.value)}
              className="border p-3 rounded"
            />

            <input
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="border p-3 rounded col-span-2"
            />
          </div>
        </div>

        {/* REASON */}
        <input
          placeholder="Reason (e.g. It's my item)"
          onChange={(e) => setReason(e.target.value)}
          className="border p-3 rounded w-full mb-3"
        />

        {/* MESSAGE */}
        <textarea
          placeholder="Explain your claim..."
          onChange={(e) => setMessage(e.target.value)}
          className="border p-3 rounded w-full mb-4"
        />

        {/* FILE */}
        <input type="file" ref={fileRef} className="mb-4" />

        {/* OTP */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={sendOtp}
            className="bg-blue-500 px-4 py-2 rounded text-white"
          >
            Send OTP
          </button>

          <input
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
            className="border p-2 rounded"
          />
        </div>

        {/* SUBMIT */}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-green-600 px-6 py-2 rounded text-white w-full disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Claim"}
        </button>
      </div>
    </div>
  );
}
