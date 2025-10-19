import React from "react"

const TrendAnalysisCard = ({
  title = "Analiză de Trenduri AI",
  children,
  onGenerate,
  loading,
}) => {
  return (
    <div className="bg-gradient-to-r from-purple-800 via-gray-800 to-gray-900 p-4 rounded-2xl mb-6 shadow-2xl border border-gray-700">
      <div className="flex items-center justify-between">
        <h3 className="text-lg md:text-xl font-bold text-white flex items-center">
          <span className="mr-2 text-2xl">✨</span>
          {title}
        </h3>
        <button
          onClick={onGenerate}
          disabled={loading}
          className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
            loading
              ? "bg-gray-700 text-gray-400"
              : "bg-pink-600 hover:bg-pink-700 text-white"
          }`}
        >
          {loading ? "Căutare..." : "Află trenduri"}
        </button>
      </div>

      <div className="mt-3">
        {children ? (
          <div className="p-3 bg-gray-900 rounded-lg border border-gray-700 text-sm text-gray-200 whitespace-pre-wrap">
            {children}
          </div>
        ) : (
          <p className="text-sm text-gray-400">
            Apasă butonul pentru a genera o scurtă analiză de trenduri.
          </p>
        )}
      </div>
    </div>
  )
}

export default TrendAnalysisCard
