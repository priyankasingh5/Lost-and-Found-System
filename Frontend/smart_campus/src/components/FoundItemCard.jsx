import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function FoundItemCard({ item }) {
  const { t } = useTranslation();
  return (
    <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

      {/* Image */}
      <img
        src={item.image || "https://via.placeholder.com/300"}
        alt={item.title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">

        {/* Title */}
        <h2 className="text-lg font-semibold text-green-400">
          {item.title}
        </h2>

        {/* Category */}
        <p className="text-sm text-gray-400 mt-1">
          Category: {item.category}
        </p>

        {/* Location */}
        <p className="text-sm text-gray-400">
          📍 {item.location}
        </p>

        {/* Date */}
        <p className="text-sm text-gray-500">
          Found on: {item.date}
        </p>

        {/* Button */}
        <Link to={`/item/${item.id}`}>
          <button className="mt-4 w-full bg-green-500 hover:bg-green-600 text-black py-2 rounded-lg font-semibold">
            View Details
          </button>
        </Link>

      </div>
    </div>
  );
}