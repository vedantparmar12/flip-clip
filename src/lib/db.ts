import Dexie, { type Table } from "dexie"

export interface CapturedPair {
  id?: number
  input: string
  output: string
  systemPrompt: string
  tags: string[]
  timestamp: number
}

export class AppDatabase extends Dexie {
  pairs!: Table<CapturedPair>

  constructor() {
    super("FewShotClipperDB")
    this.version(1).stores({
      pairs: "++id, timestamp"
    })
  }
}

export const db = new AppDatabase()