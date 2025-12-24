import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { SelectionOverlay } from "./selection-overlay"

describe("SelectionOverlay", () => {
  it("renders correctly in SELECT_INPUT mode", () => {
    render(<SelectionOverlay mode="SELECT_INPUT" />)
    expect(screen.getByText(/Select Input/i)).toBeDefined()
  })

  it("renders correctly in SELECT_OUTPUT mode", () => {
    render(<SelectionOverlay mode="SELECT_OUTPUT" />)
    expect(screen.getByText(/Select Output/i)).toBeDefined()
  })

  it("renders nothing in IDLE mode", () => {
    const { container } = render(<SelectionOverlay mode="IDLE" />)
    expect(container.firstChild).toBeNull()
  })
})