"use client";
import { motion } from "framer-motion";

export default function ProductCard({
  item,
  onView,
}: {
  item: any;
  onView: () => void;
}) {
  const isLowStock = item.stock < 10;

  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: "0px 8px 24px rgba(0,0,0,0.2)" }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 flex flex-col justify-between relative"
    >
      <span
        className={`absolute top-2 right-2 px-2 py-1 text-xs rounded-full ${
          isLowStock ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
        }`}
      >
        {isLowStock ? "Low Stock" : "In Stock"}
      </span>

      <img
        src={item.image}
        alt={item.name}
        className="h-40 w-full object-contain mb-4"
      />
      <h3 className="font-semibold text-gray-800 dark:text-gray-200">
        {item.name}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{item.vendor}</p>
      <p className="text-lg font-bold text-gray-900 dark:text-white">
        ${item.price}
      </p>
      <button
        className="mt-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        onClick={onView}
      >
        View Details
      </button>
    </motion.div>
  );
}
