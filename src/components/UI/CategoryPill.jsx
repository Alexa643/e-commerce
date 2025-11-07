import React from "react"

const CategoryPill = ({ name, isActive }) => (
  <div
    className={`px-4 py-2 rounded-full cursor-pointer text-sm font-semibold whitespace-nowrap transition-colors ${
      isActive
        ? "bg-purple-600 text-white"
        : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
    }`}
  >
    {name}
  </div>
)

export default CategoryPill
