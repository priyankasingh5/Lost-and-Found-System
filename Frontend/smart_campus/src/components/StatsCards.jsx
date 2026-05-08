import { useTranslation } from "react-i18next";
import { Package, Search, Clock, CheckCircle } from "lucide-react";

export default function StatsCards({ stats }) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-4 gap-6">

      {/* Lost Items */}
      <div className="bg-[#0f172a] p-5 rounded-xl shadow-md flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">Lost Items</p>
          <h2 className="text-2xl font-bold text-white">{stats.lost}</h2>
        </div>
        <Package className="text-red-400" size={28} />
      </div>

      {/* Found Items */}
      <div className="bg-[#0f172a] p-5 rounded-xl shadow-md flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">Found Items</p>
          <h2 className="text-2xl font-bold text-white">{stats.found}</h2>
        </div>
        <Search className="text-green-400" size={28} />
      </div>

      {/* Pending */}
      <div className="bg-[#0f172a] p-5 rounded-xl shadow-md flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">Pending</p>
          <h2 className="text-2xl font-bold text-white">{stats.pending}</h2>
        </div>
        <Clock className="text-yellow-400" size={28} />
      </div>

      {/* Resolved */}
      <div className="bg-[#0f172a] p-5 rounded-xl shadow-md flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">Resolved</p>
          <h2 className="text-2xl font-bold text-white">{stats.resolved}</h2>
        </div>
        <CheckCircle className="text-blue-400" size={28} />
      </div>

    </div>
  );
}