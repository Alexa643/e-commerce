import React, { useState, useCallback } from "react"

export const Colors = {
  primary: "#9c27b0", // Purple
}

export const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Air Max 270",
    price: 120,
    discount: "20%",
    icon: "👟", // Placeholder emoji
  },
  {
    id: 2,
    name: "Air Jordan 1",
    price: 200,
    discount: "15%",
    icon: "🏀",
  },
  {
    id: 3,
    name: "Yeezy Boost 350",
    price: 250,
    discount: "10%",
    icon: "⚡",
  },
]

export const LucideIcon = ({ name, size = 24, className = "" }) => (
  <span style={{ fontSize: size }} className={`inline-block ${className}`}>
    {name}
  </span>
)

export const makeApiCall = async (payload, model, isText) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        "Trend Title: Neon Retro Sneakers\nAnalysis: Neon colors are making a huge comeback this month. Bold hues combined with retro silhouettes are dominating social media and streetwear.\nRecommendation: Air Max 270 in Neon Pink – perfect for standing out while staying stylish."
      )
    }, 1500)
  })
}

export const GEMINI_TREND_MODEL = "mock_model"

const HomePage = ({ onProductSelect = () => {}, cartItemCount = 0 }) => {
  const [trendAnalysis, setTrendAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const generateTrendAnalysis = useCallback(async () => {
    setIsLoading(true)
    setTrendAnalysis(null)

    const userQuery = `Find the most popular sneaker trend for the current month and give a short analysis (max 50 words) and a product recommendation based on the current trends. Output only the trend title, a short analysis, and a specific recommendation.`

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: {
        parts: [
          {
            text: "You are a savvy sneaker market analyst. Provide a concise, single-paragraph response that includes a Trend Title, Analysis, and Recommendation.",
          },
        ],
      },
    }

    const textResult = await makeApiCall(payload, GEMINI_TREND_MODEL, true)
    setTrendAnalysis(textResult)
    setIsLoading(false)
  }, [])

  const TrendAnalysisCard = () => (
    <div className="bg-gray-800 p-4 rounded-xl mb-6 shadow-xl">
      <h3 className="text-xl font-bold text-white mb-3 flex items-center">
        <LucideIcon name="✨" size={22} className="mr-2 text-red-400" />
        Analiză de Trenduri AI
      </h3>
      <button
        onClick={generateTrendAnalysis}
        disabled={isLoading}
        className={`w-full py-2 rounded-lg text-sm font-semibold transition-all ${
          isLoading
            ? "bg-gray-700 text-gray-400"
            : "bg-red-600 hover:bg-red-700 text-white"
        }`}
      >
        {isLoading
          ? "Căutare Trenduri..."
          : "Află ce e în Trend (Căutare Google)"}
      </button>

      {trendAnalysis && (
        <div className="mt-3 p-3 bg-gray-900 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-300 whitespace-pre-wrap">
            {trendAnalysis}
          </p>
        </div>
      )}
    </div>
  )

  const FlashSaleItem = ({ product }) => (
    <div
      className="flex-shrink-0 w-40 bg-gray-800 rounded-xl shadow-lg mr-4 cursor-pointer hover:scale-105 transform transition-all"
      onClick={() => onProductSelect(product)}
    >
      <div className="flex items-center justify-center h-24 text-6xl">
        {product.icon}
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-white truncate">
          {product.name}
        </p>
        <p className="text-xs text-gray-400 line-through">
          ${(product.price * 1.5).toFixed(0)}
        </p>
        <p className="text-lg font-extrabold text-red-400">${product.price}</p>
        <span className="text-xs text-red-500 font-bold">
          {product.discount} OFF
        </span>
      </div>
    </div>
  )

  const CategoryPill = ({ name }) => (
    <div className="flex-shrink-0 px-4 py-2 bg-gray-700 text-white text-sm font-semibold rounded-full hover:bg-purple-600 transition-colors cursor-pointer">
      {name}
    </div>
  )

  const NewDropItem = ({ product }) => (
    <div
      className="bg-gray-800 p-3 rounded-xl mb-4 flex items-center shadow-md cursor-pointer hover:scale-105 transform transition-all"
      onClick={() => onProductSelect(product)}
    >
      <div className="w-16 h-16 flex items-center justify-center text-4xl bg-gray-700 rounded-lg mr-4">
        {product.icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-white">{product.name} (Nou)</p>
        <p className="text-lg font-bold text-white">${product.price}</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen pb-20 bg-gray-950 text-white font-sans">
      <header className="sticky top-0 z-10 p-4 bg-gray-950 border-b border-gray-800">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-black" style={{ color: Colors.primary }}>
            SNKR
          </h1>
          <div className="relative">
            <LucideIcon name="🛍️" size={24} className="text-white" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                {cartItemCount}
              </span>
            )}
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            id="searchInput"
            name="search"
            placeholder="Căutare adidași, brand, stil..."
            className="w-full py-3 pl-10 pr-4 bg-gray-800 text-white rounded-xl placeholder-gray-500 focus:ring-2 focus:ring-purple-600 focus:outline-none transition-colors"
          />
          <LucideIcon
            name="🔍"
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
        </div>
      </header>

      <main className="p-4">
        <TrendAnalysisCard />

        <h2 className="text-2xl font-bold text-white mb-4">Categorii</h2>
        <div className="flex overflow-x-auto pb-4 space-x-3 hide-scrollbar">
          <CategoryPill name="Running" />
          <CategoryPill name="Lifestyle" />
          <CategoryPill name="Basketball" />
          <CategoryPill name="Classic" />
          <CategoryPill name="Limited" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-4 mb-4 flex justify-between items-center">
          Vânzări Limitate
          <span className="text-sm font-semibold text-red-500 cursor-pointer">
            Vezi Tot
          </span>
        </h2>
        <div className="flex overflow-x-auto pb-4 space-x-4 hide-scrollbar">
          {MOCK_PRODUCTS.map((p) => (
            <FlashSaleItem key={p.id} product={p} />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mt-4 mb-4">Lansări Noi</h2>
        <div>
          {MOCK_PRODUCTS.map((p) => (
            <NewDropItem key={p.id} product={p} />
          ))}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-20 flex justify-around items-center p-3 bg-gray-900 border-t border-gray-800 shadow-2xl">
        <button className="flex flex-col items-center text-purple-500">
          <LucideIcon name="🏠" size={24} />
          <span className="text-xs mt-1">Acasă</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <LucideIcon name="🔍" size={24} />
          <span className="text-xs mt-1">Căutare</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <LucideIcon name="🛍️" size={24} />
          <span className="text-xs mt-1">Coș</span>
        </button>
        <button className="flex flex-col items-center text-gray-500">
          <LucideIcon name="👤" size={24} />
          <span className="text-xs mt-1">Profil</span>
        </button>
      </footer>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  )
}

export default HomePage
