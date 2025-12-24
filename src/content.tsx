import cssText from "data-text:~style.css"
import type { PlasmoCSConfig } from "plasmo"
import { useEffect, useState } from "react"

import { dbService } from "@/lib/db-service"
import { SelectionMachine, type SelectionData, type SelectionMode } from "@/lib/selection-machine"
import { SaveModal } from "~features/save-modal"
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
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [capturedData, setCapturedData] = useState<SelectionData>({ input: "", output: "" })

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

    const handleClick = (e: MouseEvent) => {
      if (mode === "IDLE") return

      e.preventDefault()
      e.stopPropagation()

      const target = e.target as HTMLElement
      const text = target.innerText.trim()

      if (!text) return

      const finished = machine.capture(text)
      if (finished) {
        setCapturedData(machine.getData())
        setIsModalOpen(true)
      }
    }

    document.addEventListener("mouseover", handleMouseOver, true)
    document.addEventListener("mouseout", handleMouseOut, true)
    document.addEventListener("click", handleClick, true)

    return () => {
      document.removeEventListener("mouseover", handleMouseOver, true)
      document.removeEventListener("mouseout", handleMouseOut, true)
      document.removeEventListener("click", handleClick, true)
    }
  }, [mode, machine])

  useEffect(() => {
    const handleMessage = (message: any) => {
      if (message.type === "START_SELECTION") {
        machine.start()
      }
    }

    chrome.runtime.onMessage.addListener(handleMessage)
    return () => chrome.runtime.onMessage.removeListener(handleMessage)
  }, [machine])

  const handleSave = async (meta: { systemPrompt: string; tags: string[] }) => {
    try {
      await dbService.savePair({
        input: capturedData.input,
        output: capturedData.output,
        ...meta
      })
      alert("Pair saved to local dataset!")
      setIsModalOpen(false)
    } catch (err) {
      console.error("Failed to save pair:", err)
      alert("Error saving pair. Check console.")
    }
  }

  return (
    <>
      <SelectionOverlay mode={mode} />
      <SaveModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        input={capturedData.input}
        output={capturedData.output}
      />
    </>
  )
}

export default PlasmoOverlay