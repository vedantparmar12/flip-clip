import { Button } from "@/components/ui/button"
import { Target, LayoutDashboard } from "lucide-react"

import "~style.css"

function IndexPopup() {
  const handleStart = async () => {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    })

    if (tab?.id) {
      chrome.tabs.sendMessage(tab.id, { type: "START_SELECTION" })
      window.close()
    }
  }

  const handleOpenDashboard = () => {
    chrome.tabs.create({ url: "./dashboard.html" })
  }

  return (
    <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-p-4 plasmo-bg-background plasmo-min-w-[200px] plasmo-gap-2">
      <h1 className="plasmo-text-lg plasmo-font-bold plasmo-mb-2 plasmo-text-foreground plasmo-font-mono">
        Few-Shot Clipper
      </h1>
      
      <Button 
        onClick={handleStart}
        className="plasmo-w-full plasmo-flex plasmo-items-center plasmo-gap-2"
        variant="default"
      >
        <Target className="plasmo-w-4 plasmo-h-4" />
        New Pair
      </Button>

      <Button 
        onClick={handleOpenDashboard}
        className="plasmo-w-full plasmo-flex plasmo-items-center plasmo-gap-2"
        variant="outline"
      >
        <LayoutDashboard className="plasmo-w-4 plasmo-h-4" />
        Dashboard
      </Button>
      
      <p className="plasmo-text-[10px] plasmo-text-muted-foreground plasmo-mt-2 plasmo-font-mono">
        Capture Input/Output pairs for AI training.
      </p>
    </div>
  )
}

export default IndexPopup