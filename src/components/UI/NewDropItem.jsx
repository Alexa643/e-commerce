import React from "react"

const NewDropItem = ({ product, onClick }) => (
  <div
    className="bg-gray-800 rounded-xl overflow-hidden shadow hover:shadow-lg cursor-pointer transition-all flex flex-col sm:flex-row"
    onClick={onClick}
  >
    <img
      src={product.image}
      alt={product.name}
      className="w-full sm:w-40 h-48 object-cover"
    />
    <div className="p-3 flex-1">
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-gray-400 text-sm">{product.description}</p>
      <p className="font-bold mt-2">${product.price}</p>
    </div>
  </div>
)

export default NewDropItem
