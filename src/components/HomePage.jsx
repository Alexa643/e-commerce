import React, { useState, useCallback, useEffect } from "react"

export const Colors = {
  primary: "#a855f7",
}

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Air Max 270 'Neon Splash'",
    price: 120,
    rating: 4.5,
    discount: "20%",
    icon: "👟",
    image: "https://placehold.co/300x200/A855F7/FFFFFF?text=Air+Max",

    sizes: ["US 7", "US 8", "US 9", "US 10"],
    colors: ["#A855F7", "#1D4ED8", "#4B5563"],
    colorNames: {
      "#A855F7": "Neon Purple",
      "#1D4ED8": "Royal Blue",
      "#4B5563": "Gray",
    },
    brand: "Nike",
    description:
      "The classic Air Max 270 silhouette reinvented with vibrant neon color pops, perfect for urban exploration and making a statement. Featuring a large visible Air unit for maximum comfort.",
  },
  {
    id: 2,
    name: "Air Jordan 1 'Obsidian'",
    price: 200,
    rating: 4.8,
    discount: "15%",
    icon: "🏀",
    image: "https://placehold.co/300x200/F97316/FFFFFF?text=Jordan+1",
    sizes: ["US 8", "US 9", "US 10", "US 11"],
    colors: ["#F97316", "#000000", "#FFFFFF"],
    colorNames: {
      "#F97316": "Obsidian Orange",
      "#000000": "Black",
      "#FFFFFF": "White",
    },
    brand: "Jordan",
    description:
      "An iconic silhouette from 1985, the Air Jordan 1 remains a cultural staple. This 'Obsidian' colorway features premium leather and classic high-top support for street style excellence.",
  },
  {
    id: 3,
    name: "Yeezy Boost 350 'Onyx'",
    price: 250,
    rating: 4.2,
    discount: "10%",
    icon: "⚡",
    image: "https://placehold.co/300x200/4B5563/FFFFFF?text=Yeezy",
    sizes: ["US 6", "US 7", "US 8", "US 9"],
    colors: ["#4B5563", "#000000", "#FFFFFF"],
    colorNames: {
      "#4B5563": "Dark Onyx",
      "#000000": "Black",
      "#FFFFFF": "Bone",
    },
    brand: "Adidas",
    description:
      "The Yeezy Boost 350 offers a sleek, minimal design with a signature Primeknit upper and responsive BOOST cushioning, delivering comfort and futuristic aesthetics.",
  },
]

const GEMINI_TREND_MODEL = "mock_model"

const LucideIcon = ({ name, size = 24, className = "" }) => {
  const iconMap = {
    Search: "🔍",
    ShoppingBag: "🛍️",
    Home: "🏠",
    Heart: "❤️",
    User: "👤",
    ChevronRight: "❯",
    "★": "★",
  }
  const icon = iconMap[name] || name

  return (
    <span
      style={{ fontSize: size }}
      className={`inline-block align-middle ${className}`}
      role="img"
      aria-label={name}
    >
      {icon}
    </span>
  )
}

const makeApiCall = async (payload, model, isText) => {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  return (
    "Trend Title: Retro Running Resurgence\n" +
    "Analysis: The market is seeing a massive surge in 80s and 90s inspired running shoes. Brands are leaning heavily into chunky soles, bright color blocking, and suede/mesh combinations for a nostalgic feel. This trend caters to both active users and lifestyle enthusiasts seeking comfort and vintage style.\n" +
    "Recommendation: Nike Air Max 270 'Neon Splash' – perfect for standing out while staying stylish."
  )
}

const FlashSaleItem = ({ product, onProductSelect }) => (
  <div
    className="flex-shrink-0 w-40 sm:w-48 bg-gray-800 rounded-xl shadow-2xl mr-4 overflow-hidden cursor-pointer hover:scale-[1.03] hover:shadow-purple-900/50 transform transition-all duration-300 group"
    onClick={() => onProductSelect(product)}
  >
    <div className="relative w-full h-28 bg-gray-700 flex items-center justify-center">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
        onError={(e) => {
          e.target.onerror = null
          e.target.src = product.icon
            ? `https://placehold.co/300x200/A855F7/FFFFFF?text=${product.icon}`
            : "https://placehold.co/300x200/A855F7/FFFFFF?text=SNKR"
        }}
      />
      <span className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded-full">
        {product.discount}
      </span>
    </div>
    <div className="p-3">
      <p className="text-xs text-gray-400 font-medium">Limited Drop</p>
      <p className="text-base font-semibold text-white truncate group-hover:text-purple-300">
        {product.name}
      </p>
      <div className="flex items-center mt-1">
        <p className="text-xl font-extrabold text-red-400">${product.price}</p>
        <p className="text-xs text-gray-500 line-through ml-2">
          $
          {(product.price / (1 - parseFloat(product.discount) / 100)).toFixed(
            0
          )}
        </p>
      </div>
    </div>
  </div>
)

const NewDropItem = ({ product, onProductSelect }) => (
  <div
    className="bg-gray-800 p-3 rounded-xl flex items-center shadow-lg cursor-pointer hover:bg-gray-700 transform transition-all duration-300"
    onClick={() => onProductSelect(product)}
  >
    <div className="w-16 h-16 flex items-center justify-center text-4xl bg-purple-600/20 rounded-lg mr-4 border border-purple-600">
      <span className="text-purple-400">{product.icon}</span>
    </div>
    <div className="flex-1">
      <p className="text-sm font-semibold text-gray-300">New Drop</p>
      <p className="text-lg font-bold text-white truncate">{product.name}</p>
    </div>
    <div className="text-right">
      <p className="text-xl font-extrabold text-purple-400">${product.price}</p>
      <div className="flex items-center justify-end text-yellow-400 text-sm">
        <LucideIcon name="★" size={14} className="mr-0.5" />
        <span>{product.rating}</span>
      </div>
    </div>
  </div>
)

const CategoryPill = ({ name, isActive }) => (
  <div
    className={`flex-shrink-0 px-5 py-2 text-sm font-bold rounded-full transition-colors cursor-pointer border ${
      isActive
        ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/30"
        : "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
    }`}
  >
    {name}
  </div>
)

const TrendAnalysisCard = ({ trendAnalysis, onGenerate, loading }) => {
  const parseAnalysis = (text) => {
    if (!text) return null
    const parts = {}
    const trendMatch = text.match(/Trend Title:\s*([^]+?)\n/)
    const analysisMatch = text.match(/Analysis:\s*([^]+?)\n/)
    const recommendationMatch = text.match(/Recommendation:\s*([^]+)/)

    if (trendMatch) parts.title = trendMatch[1].trim()
    if (analysisMatch) parts.analysis = analysisMatch[1].trim()
    if (recommendationMatch)
      parts.recommendation = recommendationMatch[1].trim()

    return parts.title || parts.analysis || parts.recommendation ? parts : null
  }

  const parsed = parseAnalysis(trendAnalysis)

  return (
    <div className="mb-8 p-5 bg-gray-800 rounded-2xl shadow-xl border border-purple-700/50">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-black text-white flex items-center">
          <LucideIcon name="📈" size={24} className="mr-2 text-purple-400" />
          Analiză Trend AI
        </h2>
        <button
          onClick={onGenerate}
          disabled={loading}
          className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${
            loading
              ? "bg-gray-600 text-gray-400 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700 text-white"
          }`}
        >
          {loading ? "Se încarcă..." : "Reîmprospătează"}
        </button>
      </div>

      {loading && (
        <div className="py-8 text-center text-gray-400 animate-pulse">
          <LucideIcon name="✨" size={32} className="mx-auto mb-2" />
          <p>Modelul AI analizează piața...</p>
        </div>
      )}

      {!loading && parsed && (
        <div className="mt-2">
          <h3 className="text-2xl font-extrabold text-purple-400 mb-2">
            {parsed.title || "Trend Necunoscut"}
          </h3>
          <p className="text-sm text-gray-300 mb-3 italic">
            {parsed.analysis || "Analiză indisponibilă."}
          </p>
          <div className="p-3 bg-gray-900 border-l-4 border-purple-500 rounded-r-lg">
            <p className="text-xs uppercase font-semibold text-gray-400">
              Recomandare SNKR
            </p>
            <p className="text-base font-bold text-white">
              {parsed.recommendation || "Recomandare indisponibilă."}
            </p>
          </div>
        </div>
      )}

      {!loading && !parsed && (
        <div className="text-center py-4 text-gray-500">
          <p>Apasă "Reîmprospătează" pentru a genera analiza de trend.</p>
        </div>
      )}
    </div>
  )
}

const HomePage = ({ onProductSelect = () => {}, cartItemCount = 0 }) => {
  const [trendAnalysis, setTrendAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!trendAnalysis && !isLoading) {
      generateTrendAnalysis()
    }
  }, [])

  const generateTrendAnalysis = useCallback(async () => {
    setIsLoading(true)
    setTrendAnalysis(null)

    const userQuery = `Find the most popular sneaker trend for the current month and give a short analysis (max 50 words) and a product recommendation based on the current trends. Output only the trend title, a short analysis, and a specific recommendation. Format: Trend Title: [Title]\nAnalysis: [Analysis Text]\nRecommendation: [Recommendation Text]`

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: {
        parts: [
          {
            text: "You are a savvy sneaker market analyst. Provide a concise, single-paragraph response that includes a Trend Title, Analysis, and Recommendation, using the exact format: Trend Title: [Title]\nAnalysis: [Analysis Text]\nRecommendation: [Recommendation Text]. Use Google Search for grounding.",
          },
        ],
      },
      tools: [{ google_search: {} }],
    }

    try {
      const textResult = await makeApiCall(payload, GEMINI_TREND_MODEL, true)
      setTrendAnalysis(textResult)
    } catch (e) {
      console.error("Trend analysis API call failed:", e)
      setTrendAnalysis(
        "Trend Title: Eroare de Rețea\nAnalysis: Nu s-a putut conecta la serviciul de analiză trend.\nRecommendation: Încearcă din nou mai târziu."
      )
    }

    setIsLoading(false)
  }, [])

  return (
    <div className="min-h-screen pb-28 bg-gray-950 text-white font-sans">
      <header className="sticky top-0 z-20 p-4 bg-gray-950/95 backdrop-blur-sm border-b border-gray-800 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h1
            className="text-3xl sm:text-4xl font-black tracking-wider"
            style={{ color: Colors.primary }}
          >
            SNKR
          </h1>
          <div className="relative cursor-pointer">
            <LucideIcon name="ShoppingBag" size={28} className="text-white" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full border-2 border-gray-950">
                {cartItemCount}
              </span>
            )}
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Căutare adidași, brand, stil..."
            className="w-full py-3 pl-12 pr-4 bg-gray-800 text-white rounded-xl placeholder-gray-500 focus:ring-2 focus:ring-purple-600 focus:outline-none transition-colors"
          />
          <LucideIcon
            name="Search"
            size={20}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <TrendAnalysisCard
            trendAnalysis={trendAnalysis}
            onGenerate={generateTrendAnalysis}
            loading={isLoading}
          />

          <h2 className="text-2xl font-bold text-white mb-4 mt-6">
            Categorii Populare
          </h2>
          <div className="flex overflow-x-auto pb-4 space-x-3 hide-scrollbar">
            <CategoryPill name="Lifestyle" isActive={true} />
            <CategoryPill name="Running" />
            <CategoryPill name="Basketball" />
            <CategoryPill name="Classic" />
            <CategoryPill name="Limited" />
            <CategoryPill name="Vintage" />
          </div>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4 flex justify-between items-center">
            Vânzări Limitate
            <span className="text-sm font-semibold text-purple-400 cursor-pointer hover:underline">
              Vezi Tot{" "}
              <LucideIcon
                name="ChevronRight"
                size={14}
                className="inline-block"
              />
            </span>
          </h2>
          <div className="flex overflow-x-auto pb-4 space-x-4 hide-scrollbar">
            {MOCK_PRODUCTS.map((p) => (
              <FlashSaleItem
                key={p.id}
                product={p}
                onProductSelect={onProductSelect}
              />
            ))}
          </div>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">
            Lansări Noi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {MOCK_PRODUCTS.slice(0, 2).map((p) => (
              <NewDropItem
                key={p.id}
                product={p}
                onProductSelect={onProductSelect}
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-30 flex justify-around items-center p-3 bg-gray-900 border-t border-gray-800 shadow-2xl">
        <button className="flex flex-col items-center text-purple-500 transition-colors">
          <LucideIcon name="Home" size={24} />
          <span className="text-xs mt-1 font-bold">Acasă</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-purple-400 transition-colors">
          <LucideIcon name="Search" size={24} />
          <span className="text-xs mt-1">Căutare</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-purple-400 transition-colors">
          <LucideIcon name="ShoppingBag" size={24} />
          <span className="text-xs mt-1">Coș</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-purple-400 transition-colors">
          <LucideIcon name="User" size={24} />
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
