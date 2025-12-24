import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi, beforeEach } from "vitest"
import IndexPopup from "./popup"

// Mock chrome API
const mockSendMessage = vi.fn()
const mockQuery = vi.fn()

vi.stubGlobal("chrome", {
  tabs: {
    query: mockQuery,
    sendMessage: mockSendMessage
  },
  runtime: {
    onMessage: {
      addListener: vi.fn(),
      removeListener: vi.fn()
    }
  }
})

describe("IndexPopup", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(window, 'close').mockImplementation(() => {})
  })

  it("renders the title and button", () => {
    render(<IndexPopup />)
    expect(screen.getByText(/Few-Shot Clipper/i)).toBeDefined()
    expect(screen.getByRole("button", { name: /New Pair/i })).toBeDefined()
  })

  it("sends message when button is clicked", async () => {
    mockQuery.mockResolvedValue([{ id: 123 }])
    render(<IndexPopup />)
    
    const button = screen.getByRole("button", { name: /New Pair/i })
    fireEvent.click(button)
    
    await vi.waitFor(() => {
      expect(mockQuery).toHaveBeenCalled()
      expect(mockSendMessage).toHaveBeenCalledWith(123, { type: "START_SELECTION" })
      expect(window.close).toHaveBeenCalled()
    })
  })
})