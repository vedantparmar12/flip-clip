import "fake-indexeddb/auto"
import { describe, expect, it, vi, beforeEach } from "vitest"
import { dbService } from "./db-service"
import { db } from "./db"

describe("Integration: Persistence", () => {
  beforeEach(async () => {
    await db.pairs.clear()
  })

  it("successfully persists data via dbService", async () => {
    const data = {
      input: "prompt",
      output: "completion",
      systemPrompt: "system",
      tags: ["tag1"]
    }

    const id = await dbService.savePair(data)
    const saved = await db.pairs.get(id)

    expect(saved).toBeDefined()
    expect(saved?.input).toBe(data.input)
    expect(saved?.systemPrompt).toBe(data.systemPrompt)
    expect(saved?.tags).toContain("tag1")
  })
})