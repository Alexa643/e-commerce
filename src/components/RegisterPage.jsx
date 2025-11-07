import React, { useState } from "react"
import ScreenWrapper from "./ScreenWrapper.jsx"

const RegisterPage = ({ onRegister, goBack }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    onRegister({ name, email, password })
  }

  return (
    <ScreenWrapper>
      <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
        <div className="bg-gray-900 rounded-xl shadow-xl p-8 w-full max-w-md animate-fadeIn">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Înregistrare
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Nume</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-purple-500 outline-none transition"
                placeholder="Numele tău"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-purple-500 outline-none transition"
                placeholder="ex: test@email.com"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Parolă</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-purple-500 outline-none transition"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 mt-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-bold transition-transform transform hover:scale-105"
            >
              Creează cont
            </button>
          </form>
          <button
            onClick={goBack}
            className="mt-4 w-full py-2 text-gray-400 hover:text-white transition-colors"
          >
            Înapoi
          </button>
        </div>
      </div>
    </ScreenWrapper>
  )
}

export default RegisterPage
