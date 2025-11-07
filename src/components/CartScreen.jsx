import React from "react"
import ScreenWrapper from "./ScreenWrapper.jsx"
import { LucideIcon } from "./UI/LucideIcon"
import { Colors } from "../utils/config"

const CartScreen = ({ cartItems, goBack }) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0), 0)

  return (
    <ScreenWrapper>
      <div className="min-h-screen bg-gray-950 text-white flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-gray-950 border-b border-gray-800">
          <button
            onClick={goBack}
            className="p-2 rounded-full hover:bg-gray-800"
          >
            <LucideIcon name="ChevronLeft" size={24} />
          </button>
          <h1 className="text-xl font-bold">Coșul Meu</h1>
          <div className="w-8" /> {/* Spacer */}
        </header>

        {/* Cart Items */}
        <main className="flex-1 p-4 space-y-4 overflow-y-auto">
          {cartItems.length === 0 && (
            <p className="text-gray-400 text-center mt-10">Coșul este gol.</p>
          )}

          {cartItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 bg-gray-900 p-4 rounded-xl border border-gray-800 hover:border-purple-500 transition-all animate-fadeIn"
            >
              <div className="w-20 h-20 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={
                    item.image ||
                    "https://placehold.co/400x400/8A2BE2/FFFFFF?text=No+Image"
                  }
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold">
                  {item.name || "Produs N/A"}
                </h3>
                <p className="text-gray-400 text-sm">
                  Mărime: {item.size || "N/A"}, Culoare: {item.color || "N/A"}
                </p>
                <p className="text-purple-400 font-semibold mt-1">
                  ${item.price || "0"}
                </p>
              </div>
              <button className="text-red-500 hover:text-red-400 transition-colors">
                <LucideIcon name="Trash2" size={20} />
              </button>
            </div>
          ))}
        </main>

        {/* Total + Checkout */}
        {cartItems.length > 0 && (
          <footer className="p-4 bg-gray-950 border-t border-gray-800 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400 font-semibold">Total:</span>
              <span className="text-white font-bold text-lg">
                ${totalPrice}
              </span>
            </div>
            <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-full text-white font-extrabold transition-transform transform hover:scale-105">
              Finalizează comanda
            </button>
          </footer>
        )}
      </div>
    </ScreenWrapper>
  )
}

export default CartScreen
