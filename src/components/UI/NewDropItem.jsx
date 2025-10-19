import React from "react"

const NewDropItem = ({ product, onProductSelect }) => (
  <div
    className="bg-gray-800 rounded-lg p-3 mb-3 flex items-center shadow-md cursor-pointer hover:scale-105 transform transition-all"
    onClick={() => onProductSelect && onProductSelect(product)}
  >
    <div className="w-20 h-20 flex items-center justify-center bg-gray-700 rounded-lg overflow-hidden mr-3">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-3xl">{product.icon || "👟"}</div>
      )}
    </div>
    <div className="flex-1">
      <h3 className="text-sm font-semibold text-white truncate">
        {product.name}{" "}
        {product.isNew ? (
          <span className="text-xs text-green-400">(Nou)</span>
        ) : null}
      </h3>
      <p className="text-lg font-bold text-white">${product.price}</p>
    </div>
  </div>
)

export default NewDropItem
