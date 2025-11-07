import React, { useState, useCallback } from "react"
import ScreenWrapper from "./ScreenWrapper.jsx"
import { Colors } from "../utils/config"
import { LucideIcon, makeApiCall } from "./UI/LucideIcon"

const ProductDetailsScreen = ({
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

    const userQuery = `Generate a stylish outfit suggestion for ${
      product.name
    } in ${product.colorNames?.[selectedColor] || "N/A"} color.`

    try {
      const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: {
          parts: [
            {
              text: "You are a professional fashion stylist. Respond in structured JSON.",
            },
          ],
        },
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              occasion: { type: "STRING" },
              vibe: { type: "STRING" },
              items: { type: "ARRAY", items: { type: "STRING" } },
            },
          },
        },
      }

      const result = await makeApiCall(payload)
      if (result?.occasion) setOutfitIdea(result)
      else
        setOutfitIdea({
          occasion: "Eroare",
          vibe: "Nu am putut genera sugestia.",
          items: ["Încearcă din nou."],
        })
    } catch (err) {
      console.error(err)
      setOutfitIdea({
        occasion: "Eroare",
        vibe: "Conexiune eșuată",
        items: ["Verifică rețeaua."],
      })
    }

    setIsLoading(false)
  }, [product, selectedColor])

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <p>Se încarcă detaliile produsului...</p>
      </div>
    )

  return (
    <ScreenWrapper>
      <div className="min-h-screen bg-gray-950 text-white pb-28">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-gray-950 border-b border-gray-800">
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-gray-800"
          >
            <LucideIcon name="ChevronLeft" size={24} />
          </button>
          <h1 className="text-xl font-bold truncate">{product.name}</h1>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-full ${
                isFavorite ? "text-red-500" : "text-white hover:text-red-400"
              }`}
            >
              <LucideIcon name="Heart" size={20} />
            </button>
            <div className="relative p-2">
              <LucideIcon name="ShoppingBag" size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="px-4 sm:px-6 lg:px-8 mt-4">
          {/* Two-column layout on lg screens */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Product Image */}
            <div className="lg:w-1/2 flex-shrink-0 rounded-xl overflow-hidden bg-gray-800 shadow-lg">
              <img
                src={
                  product.image ||
                  "https://placehold.co/400x400/8A2BE2/FFFFFF?text=No+Image"
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right: Product Details */}
            <div className="flex-1 flex flex-col">
              <h2 className="text-2xl font-bold">{product.name}</h2>
              <p className="text-gray-400 text-sm mb-2">
                {product.brand || "Brand N/A"}
              </p>
              <p
                className="text-3xl font-extrabold text-white mb-3"
                style={{ color: Colors.primary }}
              >
                ${product.price || "N/A"}
              </p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400">★</span>
                <span className="text-white font-semibold">
                  {product.rating || "0.0"}
                </span>
              </div>

              {/* Size Selector */}
              <h4 className="text-lg font-bold mb-2">Mărime (US)</h4>
              <div className="flex flex-wrap gap-3 mb-4">
                {product.sizes?.map((size) => (
                  <button
                    key={size}
                    className={`px-4 py-2 rounded-lg font-semibold ${
                      selectedSize === size
                        ? "bg-purple-600 border-2 border-purple-400 text-white shadow-xl"
                        : "bg-gray-800 border-2 border-gray-700 text-gray-300 hover:bg-gray-700"
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                )) || <p className="text-gray-400">Mărimi indisponibile</p>}
              </div>

              {/* Color Selector */}
              <h4 className="text-lg font-bold mb-2">
                Culoare:{" "}
                <span className="text-gray-400">
                  {product.colorNames?.[selectedColor] || "N/A"}
                </span>
              </h4>
              <div className="flex gap-3 mb-4">
                {product.colors?.map((color) => (
                  <button
                    key={color}
                    style={{ backgroundColor: color }}
                    className={`w-10 h-10 rounded-full border-4 transition-all ${
                      selectedColor === color
                        ? "border-purple-500 scale-110 shadow-lg"
                        : "border-gray-800 hover:scale-105"
                    }`}
                    onClick={() => setSelectedColor(color)}
                  />
                )) || <p className="text-gray-400">Culori indisponibile</p>}
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-4">
                {product.description || "Fără descriere disponibilă."}
              </p>

              {/* AI Outfit Suggestion */}
              <div className="p-4 bg-gray-800 rounded-xl shadow-inner">
                <h4 className="text-lg font-bold flex items-center mb-3">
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
                  className={`w-full py-3 rounded-xl text-lg font-bold ${
                    isLoading
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : "bg-purple-600 hover:bg-purple-700 text-white"
                  }`}
                >
                  {isLoading ? "Generare..." : "✨ Generează O Idee de Ținută"}
                </button>

                {outfitIdea && (
                  <div className="mt-4 p-4 bg-gray-900 border border-purple-700 rounded-lg">
                    <p className="text-sm text-gray-300 italic mb-2">
                      Generez ținuta pentru <b>{product.name}</b> în culoarea{" "}
                      <b>{product.colorNames?.[selectedColor] || "N/A"}</b>:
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
          </div>
        </main>

        {/* Add to Cart Footer */}
        <footer className="fixed bottom-0 left-0 right-0 p-4 bg-gray-950 border-t border-gray-800 shadow-2xl">
          <button
            onClick={() =>
              onAddToCart({
                id: product.id,
                size: selectedSize,
                color: selectedColor,
                quantity: 1,
                price: product.price,
              })
            }
            className="w-full py-3 rounded-full text-lg font-extrabold text-white"
            style={{ backgroundColor: Colors.primary }}
          >
            ADOUGĂ ÎN COȘ (${product.price || "N/A"})
          </button>
        </footer>
      </div>
    </ScreenWrapper>
  )
}

export default ProductDetailsScreen
