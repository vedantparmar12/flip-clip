import cssText from "data-text:~style.css"
import type { PlasmoCSConfig } from "plasmo"
import { useEffect, useState } from "react"

import { SelectionMachine, type SelectionMode } from "@/lib/selection-machine"
import { SelectionOverlay } from "~features/selection-overlay"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"]
}

export const getStyle = (): HTMLStyleElement => {
  const baseFontSize = 16
  let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)")
  const remRegex = /([\d.]+)rem/g
  updatedCssText = updatedCssText.replace(remRegex, (match, remValue) => {
    const pixelsValue = parseFloat(remValue) * baseFontSize
    return `${pixelsValue}px`
  })
  const styleElement = document.createElement("style")
  styleElement.textContent = updatedCssText
  return styleElement
}

const PlasmoOverlay = () => {
  const [mode, setMode] = useState<SelectionMode>("IDLE")
  const [machine] = useState(() => new SelectionMachine(setMode))

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      if (mode === "IDLE") return
      const target = e.target as HTMLElement
      if (target.tagName === "BODY" || target.tagName === "HTML") return

      if (mode === "SELECT_INPUT") {
        target.classList.add("fs-clipper-input-hover")
      } else if (mode === "SELECT_OUTPUT") {
        target.classList.add("fs-clipper-output-hover")
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      target.classList.remove("fs-clipper-input-hover", "fs-clipper-output-hover")
    }

    // Capture phase for highlights might be overkill but good for consistency
    document.addEventListener("mouseover", handleMouseOver, true)
    document.addEventListener("mouseout", handleMouseOut, true)

    return () => {
      document.removeEventListener("mouseover", handleMouseOver, true)
      document.removeEventListener("mouseout", handleMouseOut, true)
    }
  }, [mode])

  // TEMPORARY: Start machine on load for testing
  useEffect(() => {
    // sm.start() // Will be triggered by message later
  }, [])

  return <SelectionOverlay mode={mode} />
}

export default PlasmoOverlay