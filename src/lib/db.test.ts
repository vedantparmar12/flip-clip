import "fake-indexeddb/auto"
import { describe, expect, it, beforeEach } from "vitest"
import { db, type CapturedPair } from "./db"

describe("AppDatabase", () => {
  beforeEach(async () => {
    await db.pairs.clear()
  })

  it("can add and retrieve a captured pair", async () => {
    const pair: CapturedPair = {
      input: "Hello",
      output: "World",
      systemPrompt: "Test System",
      tags: ["test"],
      timestamp: Date.now()
    }

    const id = await db.pairs.add(pair)
    const retrieved = await db.pairs.get(id)

    expect(retrieved).toBeDefined()
    expect(retrieved?.input).toBe("Hello")
    expect(retrieved?.output).toBe("World")
  })
})