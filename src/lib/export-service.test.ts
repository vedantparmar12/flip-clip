import { describe, expect, it } from "vitest"
import { exportService } from "./export-service"
import type { CapturedPair } from "./db"

describe("exportService", () => {
  const mockPair: CapturedPair = {
    input: "hi",
    output: "hello",
    systemPrompt: "be nice",
    tags: [],
    timestamp: 1
  }

  it("formats correctly for OpenAI", () => {
    const result = JSON.parse(exportService.formatPair(mockPair, "OPENAI"))
    expect(result.messages).toHaveLength(3)
    expect(result.messages[0].role).toBe("system")
    expect(result.messages[1].content).toBe("hi")
  })

  it("formats correctly for Anthropic", () => {
    const result = JSON.parse(exportService.formatPair(mockPair, "ANTHROPIC"))
    expect(result.system).toBe("be nice")
    expect(result.messages).toHaveLength(2)
    expect(result.messages[0].role).toBe("user")
  })

  it("handles missing system prompt in OpenAI", () => {
    const noSystem = { ...mockPair, systemPrompt: "" }
    const result = JSON.parse(exportService.formatPair(noSystem, "OPENAI"))
    expect(result.messages).toHaveLength(2)
    expect(result.messages[0].role).toBe("user")
  })
})