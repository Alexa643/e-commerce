const FlashSaleItem = ({ product, onProductSelect }) => (
  <div
    className="flex-shrink-0 w-40 bg-gray-800 rounded-xl overflow-hidden shadow-lg mr-4"
    onClick={() => onProductSelect(product)}
  >
    <div className="relative">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-24 object-cover"
      />

      <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
        {product.discount} OFF
      </span>
    </div>
    <div className="p-3">
      <p className="text-sm font-semibold text-white truncate">
        {product.name}
      </p>
      <p className="text-xs text-gray-400 line-through">
        ${(product.price * 1.5).toFixed(0)}
      </p>
      <p className="text-lg font-extrabold text-red-400">${product.price}</p>
    </div>
  </div>
)
export default FlashSaleItem
