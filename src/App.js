import React, { useState, useCallback } from "react"
import HomePage from "./components/HomePage"
import { PRODUCT_MOCK } from "./utils/config"
import "./App.css"
import "./index.css"
import { ProductDetailsScreen } from "./components/ProductDetails"

const App = () => {
  const [currentPage, setCurrentPage] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState(PRODUCT_MOCK)
  const [cartItemCount, setCartItemCount] = useState(0)

  const handleProductSelect = (product) => {
    setSelectedProduct(product)
    setCurrentPage(1)
  }

  const handleBack = () => {
    setCurrentPage(0)
  }

  const handleAddToCart = useCallback((count) => {
    setCartItemCount((prev) => prev + count)
    console.log(`${count} produs(e) adăugat(e) în coș.`)
  }, [])

  if (currentPage === 1) {
    return (
      <ProductDetailsScreen
        product={selectedProduct}
        onBack={handleBack}
        onAddToCart={handleAddToCart}
        cartItemCount={cartItemCount}
      />
    )
  }

  return (
    <HomePage
      onProductSelect={handleProductSelect}
      cartItemCount={cartItemCount}
    />
  )
}

export default App
