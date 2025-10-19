import React from 'react'

const CartScreen = ({ items = [], onCheckout }) => {
  return (
    <div className="min-h-screen p-6 bg-gray-950 text-white">
      <h1 className="text-2xl font-bold mb-4">Coșul tău</h1>
      {items.length === 0 ? (
        <p className="text-gray-400">Coș gol.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((it, idx) => (
            <li key={idx} className="flex justify-between bg-gray-800 p-3 rounded-lg">
              <span>{it.name}</span>
              <span className="font-bold">${it.price}</span>
            </li>
          ))}
        </ul>
      )}
      <button onClick={onCheckout} className="mt-6 px-4 py-2 bg-purple-600 rounded-lg">Checkout</button>
    </div>
  )
}

export default CartScreen
