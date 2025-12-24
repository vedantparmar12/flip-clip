import { db, type CapturedPair } from "./db"

export const dbService = {
  async savePair(pair: Omit<CapturedPair, "id" | "timestamp">) {
    return await db.pairs.add({
      ...pair,
      timestamp: Date.now()
    })
  },

  async getAllPairs() {
    return await db.pairs.orderBy("timestamp").reverse().toArray()
  },

  async deletePair(id: number) {
    return await db.pairs.delete(id)
  }
}