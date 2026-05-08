import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function SearchFilter({ onFilter }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  const handleFilter = () => {
    onFilter({ search, category, location });
  };

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setLocation("");
    onFilter({ search: "", category: "", location: "" });
  };

  return (
    <div className="bg-gray-900 p-4 rounded-xl shadow-md mb-6">

      {/* Heading */}
      <h2 className="text-lg font-semibold text-green-400 mb-4">
        Search & Filter
      </h2>

      {/* Inputs */}
      <div className="grid md:grid-cols-3 gap-4">

        {/* Search */}
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded-lg bg-gray-800 text-white outline-none border border-gray-700 focus:border-green-400"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-green-400"
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="bags">Bags</option>
          <option value="documents">Documents</option>
          <option value="others">Others</option>
        </select>

        {/* Location */}
        <input
          type="text"
          placeholder="Location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="p-2 rounded-lg bg-gray-800 text-white outline-none border border-gray-700 focus:border-green-400"
        />

      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-4">

        <button
          onClick={handleFilter}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg text-black font-semibold"
        >
          Apply
        </button>

        <button
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg"
        >
          Reset
        </button>

      </div>

    </div>
  );
}