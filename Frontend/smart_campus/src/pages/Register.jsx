import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Register(){
  const { t } = useTranslation();
const navigate = useNavigate();
const [form,setForm] = useState({
name:"",
email:"",
password:"",
confirmPassword:""
});

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};
const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  const userData = {
    name: form.name,
    email: form.email,
    password: form.password
  };

  try {
    const res = await API.post("/auth/register", userData);

    console.log("SUCCESS:", res.data); // 🔥 check this

    alert("Register Successful");
navigate("/login");
  } catch (err) {
    console.log("FULL ERROR:", err);
  console.log("RESPONSE:", err.response);
  console.log("DATA:", err.response?.data);

    console.log("ERROR:", err.response?.data || err); // 🔥 IMPORTANT
    alert("Error in register");
  }
};


return(

<div className="min-h-screen flex items-center justify-center bg-[#020617]">

<div className="w-[900px] grid grid-cols-2 rounded-2xl overflow-hidden shadow-xl">

{/* LEFT */}

<div className="bg-gradient-to-br from-blue-500 to-purple-600 p-12 text-white flex flex-col justify-center">

<h2 className="text-xl font-semibold">
Campus Lost & Found
</h2>

<h1 className="text-4xl font-bold mt-6">
Join Us 🚀
</h1>

<p className="mt-4 text-blue-100">
Create an account to report lost items and help others.
</p>

<ul className="mt-8 space-y-3 text-blue-100">

<li>✓ Report lost items</li>
<li>✓ Find lost belongings</li>
<li>✓ Help your campus community</li>

</ul>

</div>

{/* RIGHT */}

<div className="bg-slate-900 p-12 flex flex-col justify-center">

<h2 className="text-white text-2xl font-semibold mb-6">
Create Account
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="text"
name="name"
placeholder="Full Name"
onChange={handleChange}
className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-lg text-white"
/>

<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-lg text-white"
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-lg text-white"
/>

<input
type="password"
name="confirmPassword"
placeholder="Confirm Password"
onChange={handleChange}
className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-lg text-white"
/>

<button
className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-lg text-white font-semibold"
>
Register
</button>

</form>

<p className="text-gray-400 mt-6 text-sm">

Already have an account?
<Link to="/login" className="text-blue-400 ml-1">
Login
</Link>

</p>

</div>

</div>

</div>

)

}