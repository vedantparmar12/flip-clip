import "fake-indexeddb/auto"
import { describe, expect, it, beforeEach } from "vitest"
import { db } from "./db"
import { dbService } from "./db-service"

describe("dbService", () => {
  beforeEach(async () => {
    await db.pairs.clear()
  })

  it("saves a pair with timestamp", async () => {
    const id = await dbService.savePair({
      input: "i",
      output: "o",
      systemPrompt: "s",
      tags: ["t"]
    })

    const saved = await db.pairs.get(id)
    expect(saved).toBeDefined()
    expect(saved?.timestamp).toBeDefined()
  })

  it("retrieves all pairs reversed", async () => {
    await dbService.savePair({ input: "1", output: "1", systemPrompt: "", tags: [] })
    await new Promise(r => setTimeout(r, 10)) // ensure timestamp diff
    await dbService.savePair({ input: "2", output: "2", systemPrompt: "", tags: [] })

    const all = await dbService.getAllPairs()
    expect(all).toHaveLength(2)
    expect(all[0].input).toBe("2") // Newest first
  })
})