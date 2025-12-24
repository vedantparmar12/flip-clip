export type SelectionMode = "IDLE" | "SELECT_INPUT" | "SELECT_OUTPUT"

export interface SelectionData {
  input: string
  output: string
}

export class SelectionMachine {
  private mode: SelectionMode = "IDLE"
  private data: SelectionData = { input: "", output: "" }
  private onStateChange: (mode: SelectionMode) => void

  constructor(onStateChange: (mode: SelectionMode) => void) {
    this.onStateChange = onStateChange
  }

  getMode() {
    return this.mode
  }

  getData() {
    return { ...this.data }
  }

  start() {
    this.mode = "SELECT_INPUT"
    this.data = { input: "", output: "" }
    this.onStateChange(this.mode)
  }

  stop() {
    this.mode = "IDLE"
    this.onStateChange(this.mode)
  }

  capture(text: string): boolean {
    if (this.mode === "SELECT_INPUT") {
      this.data.input = text
      this.mode = "SELECT_OUTPUT"
      this.onStateChange(this.mode)
      return false // Not finished
    } else if (this.mode === "SELECT_OUTPUT") {
      this.data.output = text
      this.mode = "IDLE"
      this.onStateChange(this.mode)
      return true // Finished
    }
    return false
  }
}