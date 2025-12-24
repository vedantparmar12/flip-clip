import { describe, expect, it, vi } from "vitest"
import { SelectionMachine } from "./selection-machine"

describe("SelectionMachine", () => {
  it("transitions states correctly", () => {
    const callback = vi.fn()
    const sm = new SelectionMachine(callback)

    expect(sm.getMode()).toBe("IDLE")

    sm.start()
    expect(sm.getMode()).toBe("SELECT_INPUT")
    expect(callback).toHaveBeenCalledWith("SELECT_INPUT")

    const finished1 = sm.capture("prompt text")
    expect(finished1).toBe(false)
    expect(sm.getMode()).toBe("SELECT_OUTPUT")
    expect(sm.getData().input).toBe("prompt text")

    const finished2 = sm.capture("completion text")
    expect(finished2).toBe(true)
    expect(sm.getMode()).toBe("IDLE")
    expect(sm.getData().output).toBe("completion text")
  })
})