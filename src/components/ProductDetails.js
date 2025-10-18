import React, { useState, useCallback } from "react"
import { Colors } from "../utils/config"
import { LucideIcon, makeApiCall } from "./UI/LucideIcon"

export const ProductDetailsScreen = ({
  product,
  onBack,
  onAddToCart,
  cartItemCount,
}) => {
  const initialSize = product?.sizes?.[2] || product?.sizes?.[0] || "N/A"
  const initialColor = product?.colors?.[0] || "#000000"

  const [selectedSize, setSelectedSize] = useState(initialSize)
  const [selectedColor, setSelectedColor] = useState(initialColor)
  const [isFavorite, setIsFavorite] = useState(false)
  const [outfitIdea, setOutfitIdea] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const generateOutfitIdea = useCallback(async () => {
    setIsLoading(true)
    setOutfitIdea(null)

    const userQuery = `Generate a stylish outfit suggestion for an urban setting based on this product: ${product.name} in ${product.colorNames[selectedColor]} color. Price: $${product.price}. Provide one occasion, one vibe, and three specific clothing/accessory items.`

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: {
        parts: [
          {
            text: "You are a professional fashion stylist. Provide a structured JSON response only.",
          },
        ],
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            occasion: {
              type: "STRING",
              description: "The best occasion for this outfit.",
            },
            vibe: { type: "STRING", description: "The overall style or vibe." },
            items: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "Three specific items to complete the outfit.",
            },
          },
        },
      },
    }

    const result = await makeApiCall(payload)

    if (result && typeof result === "object" && result.occasion) {
      setOutfitIdea(result)
    } else {
      setOutfitIdea({
        occasion: "Eroare",
        vibe: "Nu am putut genera sugestia.",
        items: ["Încearcă din nou."],
      })
    }

    setIsLoading(false)
  }, [product, selectedColor])

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <p>Se încarcă detaliile produsului...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20 bg-gray-950 text-white font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-gray-950 border-b border-gray-800">
        <button
          onClick={onBack}
          className="text-white p-2 rounded-full hover:bg-gray-800 transition-colors"
        >
          <LucideIcon name="ChevronLeft" size={24} />
        </button>
        <h1 className="text-xl font-bold">{product.name}</h1>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 rounded-full transition-colors ${
              isFavorite
                ? "text-red-500 bg-gray-800"
                : "text-white bg-gray-800 hover:text-red-400"
            }`}
          >
            <LucideIcon name="Heart" size={20} />
          </button>
          <div className="relative">
            <LucideIcon name="ShoppingBag" size={20} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                {cartItemCount}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* IMAGINE */}
      <div className="p-4 pt-0">
        <div className="relative mb-6 rounded-xl overflow-hidden bg-gray-800 shadow-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto max-h-80 object-cover"
            onError={(e) => {
              e.target.onerror = null
              e.target.src =
                "https://placehold.co/400x300/8A2BE2/FFFFFF?text=Produs+Indisponibil"
            }}
          />
        </div>

        {/* DETALII PRODUS */}
        <div className="mb-6 border-b border-gray-800 pb-4">
          <h2 className="text-xs font-semibold uppercase text-gray-400">
            {product.brand}
          </h2>
          <h3 className="text-3xl font-extrabold text-white mt-1">
            {product.name}
          </h3>
          <div className="flex justify-between items-center mt-3">
            <p
              className="text-4xl font-black"
              style={{ color: Colors.primary }}
            >
              ${product.price}
            </p>
            <div className="flex items-center space-x-1 p-2 bg-gray-800 rounded-full">
              <span className="text-yellow-400">★</span>
              <span className="text-white font-semibold text-lg">
                {product.rating}
              </span>
            </div>
          </div>
        </div>

        {/* SELECTARE MARIME */}
        <h4 className="text-lg font-bold text-white mb-3">Mărime (US)</h4>
        <div className="flex flex-wrap gap-3 mb-6">
          {product.sizes.map((size) => (
            <button
              key={size}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                selectedSize === size
                  ? "bg-purple-600 border-2 border-purple-400 text-white shadow-xl"
                  : "bg-gray-800 border-2 border-gray-700 text-gray-300 hover:bg-gray-700"
              }`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        {/* SELECTARE CULOARE */}
        <h4 className="text-lg font-bold text-white mb-3">
          Culoare:{" "}
          <span className="text-gray-400">
            {product.colorNames[selectedColor]}
          </span>
        </h4>
        <div className="flex gap-3 mb-6">
          {product.colors.map((color) => (
            <button
              key={color}
              style={{ backgroundColor: color }}
              className={`w-10 h-10 rounded-full border-4 transition-all duration-200 ${
                selectedColor === color
                  ? "border-purple-500 scale-110 shadow-lg"
                  : "border-gray-800 hover:scale-105"
              }`}
              onClick={() => setSelectedColor(color)}
            />
          ))}
        </div>

        {/* DESCRIERE */}
        <div className="mb-6">
          <h4 className="text-lg font-bold text-white mb-2">
            Descriere Produs
          </h4>
          <p className="text-sm text-gray-400 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* OUTFIT AI */}
        <div className="mb-6 p-4 bg-gray-800 rounded-xl shadow-inner">
          <h4 className="text-lg font-bold text-white flex items-center mb-3">
            <LucideIcon
              name="Sparkles"
              size={20}
              className="mr-2 text-purple-400"
            />
            Sugestie de ținută AI
          </h4>

          <button
            onClick={generateOutfitIdea}
            disabled={isLoading}
            className={`w-full py-3 rounded-xl text-lg font-bold transition-all ${
              isLoading
                ? "bg-gray-600 text-gray-400"
                : "bg-purple-600 hover:bg-purple-700 text-white"
            }`}
          >
            {isLoading ? "Generare..." : "✨ Generează O Idee de Ținută"}
          </button>

          {outfitIdea && (
            <div className="mt-4 p-4 bg-gray-900 border border-purple-700 rounded-lg">
              <p className="text-sm text-gray-300 italic mb-2">
                Generez ținuta pentru pantoful <b>{product.name}</b> în culoarea{" "}
                <b>{product.colorNames[selectedColor]}</b>:
              </p>
              <p className="text-white font-semibold mb-1">
                Ocazie:{" "}
                <span className="text-purple-400 font-normal">
                  {outfitIdea.occasion}
                </span>
              </p>
              <p className="text-white font-semibold mb-3">
                Vibe:{" "}
                <span className="text-purple-400 font-normal">
                  {outfitIdea.vibe}
                </span>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-300">
                {outfitIdea.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-gray-950 border-t border-gray-800 shadow-2xl">
        <button
          onClick={() => onAddToCart(1)}
          className="w-full py-3 rounded-full text-lg font-extrabold text-white transition-colors"
          style={{ backgroundColor: Colors.primary }}
        >
          ADOUGĂ ÎN COȘ (${product.price})
        </button>
      </footer>
    </div>
  )
}

export default ProductDetailsScreen
