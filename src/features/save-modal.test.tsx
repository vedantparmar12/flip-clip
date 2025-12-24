import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { SaveModal } from "./save-modal"

describe("SaveModal", () => {
  it("renders correctly when open", () => {
    render(
      <SaveModal 
        isOpen={true} 
        onClose={() => {}} 
        onSave={() => {}} 
        input="Test Input" 
        output="Test Output" 
      />
    )
    expect(screen.getByText("Review & Save Pair")).toBeDefined()
    expect(screen.getByText("Test Input")).toBeDefined()
    expect(screen.getByText("Test Output")).toBeDefined()
  })

  it("can add tags", () => {
    render(
      <SaveModal 
        isOpen={true} 
        onClose={() => {}} 
        onSave={() => {}} 
        input="i" 
        output="o" 
      />
    )
    const input = screen.getByPlaceholderText(/e.g. python/i)
    
    fireEvent.change(input, { target: { value: "newtag" } })
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" })
    
    expect(screen.getByText("newtag")).toBeDefined()
  })
})