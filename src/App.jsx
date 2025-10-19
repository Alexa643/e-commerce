import React, { useState } from "react"
import HomePage from "../src/components/HomePage.jsx"
import ProductDetailsScreen from "../src/components/ProductDetails.jsx"
import CartScreen from "../src/components/CartScreen.jsx"

const App = () => {
  const [currentScreen, setCurrentScreen] = useState("home")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartItems, setCartItems] = useState([])

  // Select a product to view details
  const handleProductSelect = (product) => {
    setSelectedProduct(product)
    setCurrentScreen("productDetails")
  }

  // Add product to cart
  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product])
    setCurrentScreen("cart")
  }

  // Navigate back to home
  const goHome = () => setCurrentScreen("home")

  // Navigate to cart
  const goCart = () => setCurrentScreen("cart")

  return (
    <>
      {currentScreen === "home" && (
        <HomePage
          onProductSelect={handleProductSelect}
          cartItemCount={cartItems.length}
        />
      )}
      {currentScreen === "productDetails" && selectedProduct && (
        <ProductDetailsScreen
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          goBack={goHome}
        />
      )}
      {currentScreen === "cart" && (
        <CartScreen cartItems={cartItems} goBack={goHome} />
      )}
    </>
  )
}

export default App
