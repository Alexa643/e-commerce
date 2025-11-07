import React from "react"
import { LucideIcon } from "./LucideIcon"

const TrendAnalysisCard = ({
  title = "Trend Sneakers This Week",
  description = "Most popular sneakers based on user interest.",
  onView = () => {},
}) => {
  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 mb-6 hover:border-purple-500 transition-all">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-full sm:w-32 h-32 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1606813909770-2e8b124ec1cf?auto=format&fit=crop&w=400&q=80"
            alt="Trend"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg">{title}</h3>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
          <button
            onClick={onView}
            className="mt-3 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            <LucideIcon name="TrendingUp" size={16} />
            Vezi detalii
          </button>
        </div>
      </div>
    </div>
  )
}

export default TrendAnalysisCard
