import React from "react"
import Header from "./UI/Header"
import Footer from "./UI/Footer"
import TrendAnalysisCard from "./UI/TrendAnalysisCard"
import FlashSaleItem from "./UI/FlashSaleItem"
import NewDropItem from "./UI/NewDropItem"
import CategoryPill from "./UI/CategoryPill"
import ScreenWrapper from "./ScreenWrapper.jsx"

// Mock products
const flashSaleProducts = [
  {
    id: 1,
    name: "Air Max 90",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1606813909770-2e8b124ec1cf?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Jordan 1 Retro",
    price: 220,
    image:
      "https://images.unsplash.com/photo-1616628184153-13f5c2b8f77c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Yeezy Boost 350",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1618005198919-0c7c3e81e4c3?auto=format&fit=crop&w=400&q=80",
  },
]

const newDropProducts = [
  {
    id: 4,
    name: "Nike Dunk Low",
    price: 200,
    image:
      "https://images.unsplash.com/photo-1622121372781-1b431cf2f617?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    name: "Adidas ZX 2K",
    price: 190,
    image:
      "https://images.unsplash.com/photo-1616625860105-bb7dfbdf9279?auto=format&fit=crop&w=400&q=80",
  },
]

const HomePage = ({
  onProductSelect,
  cartItemCount,
  openLogin,
  openRegister,
  isLoggedIn,
  onLogout,
}) => {
  return (
    <ScreenWrapper>
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center">
        <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <Header
            openLogin={openLogin}
            openRegister={openRegister}
            isLoggedIn={isLoggedIn}
            onLogout={onLogout}
            cartItemCount={cartItemCount}
          />

          <main className="mt-4 space-y-6">
            {/* Trend Analysis */}
            <TrendAnalysisCard onView={() => console.log("Trend clicked")} />

            {/* Categorii */}
            <section>
              <h2 className="text-xl font-bold mb-4">Categorii Populare</h2>
              <div className="flex overflow-x-auto space-x-3 hide-scrollbar pb-2">
                <CategoryPill name="Lifestyle" isActive />
                <CategoryPill name="Running" />
                <CategoryPill name="Basketball" />
                <CategoryPill name="Classic" />
                <CategoryPill name="Limited" />
                <CategoryPill name="Vintage" />
              </div>
            </section>

            {/* Flash Sale */}
            <section>
              <h2 className="text-xl font-bold mb-4">Vânzări Limitate</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {flashSaleProducts.map((p) => (
                  <FlashSaleItem
                    key={p.id}
                    product={p}
                    onClick={() => onProductSelect(p)}
                  />
                ))}
              </div>
            </section>

            {/* New Drops */}
            <section>
              <h2 className="text-xl font-bold mb-4">Lansări Noi</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {newDropProducts.map((p) => (
                  <NewDropItem
                    key={p.id}
                    product={p}
                    onView={() => onProductSelect(p)}
                  />
                ))}
              </div>
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </ScreenWrapper>
  )
}

export default HomePage
