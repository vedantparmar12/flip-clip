import { describe, expect, it } from "vitest"
import { cn } from "./utils"

describe("utils", () => {
  it("cn merges classes correctly", () => {
    expect(cn("c-1", "c-2")).toBe("c-1 c-2")
    expect(cn("p-4", "p-2")).toBe("p-2") // tailwind-merge override
  })
})