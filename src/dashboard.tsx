import { useState } from "react"
import "~style.css"

function Dashboard() {
  return (
    <div className="plasmo-min-h-screen plasmo-bg-background plasmo-text-foreground plasmo-font-mono plasmo-p-8">
      <div className="plasmo-max-w-6xl plasmo-mx-auto">
        <header className="plasmo-mb-8">
          <h1 className="plasmo-text-2xl plasmo-font-bold">Dataset Dashboard</h1>
          <p className="plasmo-text-muted-foreground">Manage and export your captured pairs.</p>
        </header>
        
        <main>
          <div className="plasmo-rounded-lg plasmo-border plasmo-bg-card plasmo-text-card-foreground plasmo-shadow-sm plasmo-p-6">
            <p>Loading data...</p>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard