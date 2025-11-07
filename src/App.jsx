import React, { useState } from "react"
import HomePage from "./components/HomePage.jsx"
import ProductDetailsScreen from "./components/ProductDetails.jsx"
import CartScreen from "./components/CartScreen.jsx"
import LoginPage from "./components/LoginPage.jsx"
import RegisterPage from "./components/RegisterPage.jsx"

const App = () => {
  const [currentScreen, setCurrentScreen] = useState("home")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [token, setToken] = useState(() => localStorage.getItem("snkr_token"))

  const isLoggedIn = !!token

  const handleProductSelect = (product) => {
    setSelectedProduct(product)
    setCurrentScreen("productDetails")
  }

  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product])
    setCurrentScreen("cart")
  }

  const handleLogin = (creds) => {
    const t = "mock-token-" + Date.now()
    localStorage.setItem("snkr_token", t)
    setToken(t)
    setCurrentScreen("home")
  }

  const handleRegister = (data) => {
    const t = "mock-token-" + Date.now()
    localStorage.setItem("snkr_token", t)
    setToken(t)
    setCurrentScreen("home")
  }

  const handleLogout = () => {
    localStorage.removeItem("snkr_token")
    setToken(null)
    setCurrentScreen("home")
  }

  const goHome = () => setCurrentScreen("home")

  return (
    <>
      {currentScreen === "home" && (
        <HomePage
          onProductSelect={handleProductSelect}
          cartItemCount={cartItems.length}
          openLogin={() => setCurrentScreen("login")}
          openRegister={() => setCurrentScreen("register")}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}
      {currentScreen === "login" && (
        <LoginPage onLogin={handleLogin} goBack={goHome} />
      )}
      {currentScreen === "register" && (
        <RegisterPage onRegister={handleRegister} goBack={goHome} />
      )}
      {currentScreen === "productDetails" && selectedProduct && (
        <ProductDetailsScreen
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onBack={goHome}
          cartItemCount={cartItems.length}
        />
      )}
      {currentScreen === "cart" && (
        <CartScreen cartItems={cartItems} goBack={goHome} />
      )}
    </>
  )
}

export default App
