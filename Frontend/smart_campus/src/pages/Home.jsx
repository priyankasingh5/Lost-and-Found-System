import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Search, ShieldCheck, MapPin, Upload,Handshake, CheckCircle } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-white transition-colors duration-300">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white">
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Lost Something on Campus?
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mb-8">
          Report lost items or help others find their belongings easily and
          securely.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-6 mt-6 flex-wrap justify-center text-sm opacity-90">
          <div className="flex items-center gap-2">
            <Search size={18} />
            <span>Smart Search</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={18} />
            <span>Campus Tracking</span>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck size={18} />
            <span>Secure Claims</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-10">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <Step
            icon={Upload}
            number="1"
            title="Report"
            desc="Submit details of your lost item"
          />
          <Step
            icon={Search}
            number="2"
            title="Match"
            desc="System finds possible matches"
          />
          <Step
            icon={Handshake}
            number="3"
            title="Claim"
            desc="Verify and claim your item"
          />
          <Step
            icon={CheckCircle}
            number="4"
            title="Recover"
            desc="Get your item back safely"
          />
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="text-center py-16 bg-gray-100 dark:bg-slate-900">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Find Your Lost Item?
        </h2>

        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Go to Dashboard
        </button>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

/* STEP COMPONENT */
function Step({ icon: Icon, number, title, desc }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow hover:scale-105 transition">
      <div className="flex justify-center mb-3 text-blue-500">
        <Icon size={28} />
      </div>
      <div className="text-xl font-bold mb-1">{number}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{desc}</p>
    </div>
  );
}
