import { useEffect, useState } from "react"
import type { SelectionMode } from "@/lib/selection-machine"

interface Props {
  mode: SelectionMode
}

export const SelectionOverlay = ({ mode }: Props) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    if (mode !== "IDLE") {
      window.addEventListener("mousemove", handleMouseMove)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mode])

  if (mode === "IDLE") return null

  const isInput = mode === "SELECT_INPUT"
  const label = isInput ? "Select Input (User Prompt)" : "Now Select Output (AI Response)"
  const bgColor = isInput ? "plasmo-bg-blue-600" : "plasmo-bg-green-600"

  return (
    <div
      className={`plasmo-fixed plasmo-pointer-events-none plasmo-z-[99999] plasmo-px-2 plasmo-py-1 plasmo-rounded plasmo-text-white plasmo-text-xs plasmo-font-bold plasmo-shadow-lg ${bgColor}`}
      style={{
        top: mousePos.y + 15,
        left: mousePos.x + 15
      }}>
      {label}
    </div>
  )
}