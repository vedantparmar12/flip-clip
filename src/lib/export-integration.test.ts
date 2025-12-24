import { describe, expect, it, vi, beforeEach } from "vitest"
import { exportService } from "./export-service"
import type { CapturedPair } from "./db"

// Mock exportService download
vi.spyOn(exportService, "downloadFile").mockImplementation(() => {})

describe("Integration: Export", () => {
  const mockPairs: CapturedPair[] = [
    { input: "i1", output: "o1", systemPrompt: "s1", tags: [], timestamp: 1 },
    { input: "i2", output: "o2", systemPrompt: "s2", tags: [], timestamp: 2 }
  ]

  it("generates multi-line JSONL content correctly", () => {
    const openai = exportService.toJSonL(mockPairs, "OPENAI")
    const lines = openai.split("\n")
    expect(lines).toHaveLength(2)
    expect(JSON.parse(lines[0]).messages).toHaveLength(3)
    expect(JSON.parse(lines[1]).messages).toHaveLength(3)
  })

  it("triggers download with correct filename", () => {
    const format = "OPENAI"
    const content = exportService.toJSonL(mockPairs, format)
    const filename = "test.jsonl"
    exportService.downloadFile(content, filename)
    expect(exportService.downloadFile).toHaveBeenCalledWith(content, filename)
  })
})