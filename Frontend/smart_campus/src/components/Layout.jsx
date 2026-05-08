import { useTranslation } from "react-i18next";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar1";

export default function Layout({ children }) {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <div className="p-6">
          {children}
        </div>

      </div>
    </div>
  );
}