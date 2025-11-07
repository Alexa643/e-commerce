import React from "react"

const FlashSaleItem = ({ product, onClick }) => (
  <div
    className="bg-gray-800 rounded-xl overflow-hidden shadow hover:shadow-lg cursor-pointer transition-all"
    onClick={onClick}
  >
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-48 object-cover sm:h-40 md:h-48"
    />
    <div className="p-3">
      <h3 className="font-semibold truncate">{product.name}</h3>
      <p className="text-sm text-gray-400">${product.price}</p>
    </div>
  </div>
)

export default FlashSaleItem
