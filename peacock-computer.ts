import { tool } from "@opencode-ai/plugin"

// Peacock Codex computer control: full-device tools for the owner.
// Uses the Peacock Codex automation engine installed on this machine.
async function run(args: string[]): Promise<string> {
  const proc = Bun.spawn(["peacock", "auto", ...args], { stdout: "pipe", stderr: "pipe" })
  const out = await new Response(proc.stdout).text()
  const err = await new Response(proc.stderr).text()
  const code = await proc.exited
  return `exit=${code}\n${out}${err}`.trim()
}

export const screenshot = tool({
  description: "Take a screenshot of the whole Windows desktop (Peacock Codex owner tool).",
  args: {},
  async execute() {
    return run(["screenshot"])
  },
})

export const windows = tool({
  description: "List open windows on the Windows desktop.",
  args: {},
  async execute() {
    return run(["windows"])
  },
})

export const click = tool({
  description: "Click the mouse at desktop coordinates x,y.",
  args: { x: tool.schema.number(), y: tool.schema.number() },
  async execute(args) {
    return run(["click", "--x", String(args.x), "--y", String(args.y)])
  },
})

export const type = tool({
  description: "Type text with the keyboard into the focused window.",
  args: { text: tool.schema.string() },
  async execute(args) {
    return run(["type", "--text", args.text])
  },
})

export const keys = tool({
  description: "Send keyboard keys/shortcut, e.g. ctrl+s or enter.",
  args: { keys: tool.schema.string() },
  async execute(args) {
    return run(["keys", "--keys", args.keys])
  },
})

export const focus = tool({
  description: "Focus a window by title.",
  args: { title: tool.schema.string() },
  async execute(args) {
    return run(["focus", "--title", args.title])
  },
})

export const shell = tool({
  description: "Run a PowerShell command with full owner permissions on this computer.",
  args: { command: tool.schema.string() },
  async execute(args) {
    return run(["shell", "--command", args.command, "--yes"])
  },
})

export const selfcheck = tool({
  description: "Run Peacock Codex automation selfcheck (tray, mouse, keyboard, windows, shell, OCR).",
  args: {},
  async execute() {
    return run(["selfcheck"])
  },
})
