import { useTranslation } from "react-i18next";
import API from "../services/api";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ FIX

export default function Login(){
const { t } = useTranslation();
const navigate = useNavigate(); // ✅ FIX

const [form,setForm] = useState({
  email:"",
  password:""
});

const handleChange = (e)=>{
  setForm({...form,[e.target.name]:e.target.value});
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.email || !form.password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await API.post("/auth/login", form);

    localStorage.setItem("user", JSON.stringify(res.data));

    alert("Login Successful");

    navigate("/dashboard");

  } catch (err) {
    if (err.response) {
      if (err.response.status === 401) {
        alert("Invalid Password");
      } else if (err.response.status === 404) {
        alert("User not found");
      } else {
        alert("Server Error");
      }
    } else {
      alert("Network Error");
    }
  }
};

return(

<div className="min-h-screen flex items-center justify-center bg-[#020617]">

<div className="w-[900px] grid grid-cols-2 rounded-2xl overflow-hidden shadow-xl">

{/* LEFT PANEL */}

<div className="bg-gradient-to-br from-blue-500 to-purple-600 p-12 text-white flex flex-col justify-center">

<h2 className="text-xl font-semibold">
Campus Lost & Found
</h2>

<h1 className="text-4xl font-bold mt-6">
Welcome Back 👋
</h1>

<p className="mt-4 text-blue-100">
Login to manage lost and found items across campus.
</p>

<ul className="mt-8 space-y-3 text-blue-100">
<li>✓ Report lost items easily</li>
<li>✓ Find items reported by others</li>
<li>✓ Track item recovery</li>
</ul>

</div>

{/* RIGHT PANEL */}

<div className="bg-slate-900 p-12 flex flex-col justify-center">

<h2 className="text-white text-2xl font-semibold mb-6">
Sign in to your account
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="email"
name="email"
placeholder="Enter email"
onChange={handleChange}
className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-lg text-white"
/>

<input
type="password"
name="password"
placeholder="Enter password"
onChange={handleChange}
className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-lg text-white"
/>

<button
className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-lg text-white font-semibold"
>
Login
</button>

</form>

<p className="text-gray-400 mt-6 text-sm">
New here?
<Link to="/register" className="text-blue-400 ml-1">
Create account
</Link>
</p>

</div>

</div>

</div>

);
}