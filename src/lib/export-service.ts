import type { CapturedPair } from "./db"

export type ExportFormat = "OPENAI" | "ANTHROPIC"

export const exportService = {
  formatPair(pair: CapturedPair, format: ExportFormat): string {
    if (format === "OPENAI") {
      const messages = []
      if (pair.systemPrompt) {
        messages.push({ role: "system", content: pair.systemPrompt })
      }
      messages.push({ role: "user", content: pair.input })
      messages.push({ role: "assistant", content: pair.output })
      return JSON.stringify({ messages })
    } else {
      // ANTHROPIC
      return JSON.stringify({
        system: pair.systemPrompt || "",
        messages: [
          { role: "user", content: pair.input },
          { role: "assistant", content: pair.output }
        ]
      })
    }
  },

  toJSonL(pairs: CapturedPair[], format: ExportFormat): string {
    return pairs.map(p => this.formatPair(p, format)).join("\n")
  },

  downloadFile(content: string, filename: string) {
    const blob = new Blob([content], { type: "application/x-jsonlines" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
}