import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { describe, expect, it, vi, beforeEach } from "vitest"
import { DashboardTable } from "./dashboard-table"
import { dbService } from "@/lib/db-service"

// Mock dbService
vi.mock("@/lib/db-service", () => ({
  dbService: {
    getAllPairs: vi.fn(),
    deletePair: vi.fn()
  }
}))

describe("DashboardTable", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders empty state", async () => {
    vi.mocked(dbService.getAllPairs).mockResolvedValue([])
    render(<DashboardTable />)
    
    await waitFor(() => {
      expect(screen.getByText("No pairs captured yet.")).toBeDefined()
    })
  })

  it("renders pairs and handles delete", async () => {
    const mockPairs = [
      { id: 1, input: "i1", output: "o1", systemPrompt: "s1", tags: ["t1"], timestamp: 123 }
    ]
    vi.mocked(dbService.getAllPairs).mockResolvedValue(mockPairs)
    
    render(<DashboardTable />)
    
    await waitFor(() => {
      expect(screen.getByText("i1")).toBeDefined()
    })

    const buttons = screen.getAllByRole("button")
    const deleteBtn = buttons.find(b => b.querySelector(".lucide-trash2"))
    if (!deleteBtn) throw new Error("Delete button not found")
    
    fireEvent.click(deleteBtn)

    await waitFor(() => {
      expect(dbService.deletePair).toHaveBeenCalledWith(1)
      expect(dbService.getAllPairs).toHaveBeenCalledTimes(2) // Initial + after delete
    })
  })
})