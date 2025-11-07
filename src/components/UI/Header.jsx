import React from "react"
import { LucideIcon } from "./LucideIcon"

const Header = ({
  openLogin,
  openRegister,
  isLoggedIn,
  onLogout,
  cartItemCount,
}) => {
  return (
    <header className="flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8 bg-gray-950 border-b border-gray-800 sticky top-0 z-20">
      <h1 className="text-xl font-bold">SNKR Shop</h1>
      <div className="flex items-center space-x-4">
        {isLoggedIn ? (
          <button
            onClick={onLogout}
            className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700"
          >
            Logout
          </button>
        ) : (
          <>
            <button
              onClick={openLogin}
              className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700"
            >
              Login
            </button>
            <button
              onClick={openRegister}
              className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700"
            >
              Register
            </button>
          </>
        )}
        <div className="relative">
          <LucideIcon name="ShoppingBag" size={24} />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full">
              {cartItemCount}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
