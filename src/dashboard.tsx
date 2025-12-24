import { DashboardTable } from "~features/dashboard-table"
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
          <DashboardTable />
        </main>
      </div>
    </div>
  )
}

export default Dashboard