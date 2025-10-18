// src/components/UI/LucideIcon.js
import React from "react"

// ✅ Model Gemini
export const GEMINI_TREND_MODEL = "gemini-2.5-flash-preview-09-2025"

// ✅ URL API Gemini
export const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key="

// NOTE: Adaugă aici cheia ta de API
const apiKey = ""

// ✅ Funcție de apel API
export const makeApiCall = async (
  payload,
  model = GEMINI_TREND_MODEL,
  tools = false
) => {
  const url = `${GEMINI_API_URL}${apiKey}`

  const finalPayload = {
    ...payload,
    tools: tools ? [{ google_search: {} }] : undefined,
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalPayload),
      })

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`)

      const result = await response.json()
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text || null

      if (
        text &&
        payload.generationConfig?.responseMimeType === "application/json"
      ) {
        try {
          return JSON.parse(text)
        } catch (e) {
          console.error("Failed to parse JSON response:", e)
          return null
        }
      }

      return text
    } catch (error) {
      console.error(`Attempt ${attempt + 1}: API call failed.`, error)
      if (attempt < 2)
        await new Promise((res) => setTimeout(res, Math.pow(2, attempt) * 1000))
      else return "Eroare la generarea conținutului AI."
    }
  }
}

export const LucideIcon = ({
  name,
  className = "",
  size = 24,
  onClick,
  fill = "none",
}) => {
  const Icon = React.useMemo(() => {
    const icons = {
      Search: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      ),
      ChevronLeft: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      ),
      ShoppingBag: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
      Heart: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      ),
      Sparkles: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.2 1.2L3 12l5.9 1.9a2 2 0 0 1 1.2 1.2L12 21l1.9-5.9a2 2 0 0 1 1.2-1.2L21 12l-5.9-1.9a2 2 0 0 1-1.2-1.2Z" />
        </svg>
      ),
      Home: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      User: (props) => (
        <svg
          {...props}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    }
    return icons[name] || (() => <span className="text-white">?</span>)
  }, [name, size, fill])

  return <Icon className={className} onClick={onClick} />
}
