import { useState, useEffect } from "react"

export default function Toast({ message = "", duration = 3000 }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (message) {
      setVisible(true)
      const timer = setTimeout(() => setVisible(false), duration)
      return () => clearTimeout(timer)
    }
  }, [message, duration])

  if (!visible) return null

  return (
    <div className="fixed bottom-5 right-5 bg-amber-800 text-white px-6 py-3 rounded-lg shadow-lg">
      {message}
    </div>
  )
}
