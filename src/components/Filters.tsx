"use client";
import { useState } from "react";

export default function Filters({
  categories,
  statuses,
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange,
  total,
}: {
  categories: Record<string, number>;
  statuses: Record<string, number>;
  selectedCategory: string;
  selectedStatus: string;
  onCategoryChange: (val: string) => void;
  onStatusChange: (val: string) => void;
  total: number;
}) {
  const [openCategory, setOpenCategory] = useState(false);
  const [openStatus, setOpenStatus] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
        Filters
      </h3>

      {/* Category Dropdown */}
      <div>
        <button
          className="w-full flex justify-between items-center py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800"
          onClick={() => setOpenCategory(!openCategory)}
        >
          <span>Categories</span>
          <span>{openCategory ? "-" : "+"}</span>
        </button>
        {openCategory && (
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === ""}
                onChange={() => onCategoryChange("")}
              />
              <span className="flex-1">All</span>
              <span className="text-xs text-gray-500">[{total}]</span>
            </label>
            {Object.entries(categories).map(([key, count]) => (
              <label
                key={key}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === key}
                  onChange={() => onCategoryChange(key)}
                />
                <span className="flex-1 capitalize">{key}</span>
                <span className="text-xs text-gray-500">[{count}]</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Status Dropdown */}
      <div>
        <button
          className="w-full flex justify-between items-center py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800"
          onClick={() => setOpenStatus(!openStatus)}
        >
          <span>Status</span>
          <span>{openStatus ? "-" : "+"}</span>
        </button>
        {openStatus && (
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                checked={selectedStatus === ""}
                onChange={() => onStatusChange("")}
              />
              <span className="flex-1">All</span>
              <span className="text-xs text-gray-500">[{total}]</span>
            </label>
            {Object.entries(statuses).map(([key, count]) => (
              <label
                key={key}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="status"
                  checked={selectedStatus === key}
                  onChange={() => onStatusChange(key)}
                />
                <span className="flex-1 capitalize">{key}</span>
                <span className="text-xs text-gray-500">[{count}]</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
