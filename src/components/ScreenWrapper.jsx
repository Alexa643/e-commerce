import React, { useState, useEffect } from "react"

const ScreenWrapper = ({ children }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      className={`transition-all duration-300 ease-out transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
    >
      {children}
    </div>
  )
}

export default ScreenWrapper
