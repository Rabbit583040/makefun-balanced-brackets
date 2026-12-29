import { readdirSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
for (const file of readdirSync("/input").filter((f) => f.endsWith(".in")).sort()) {
  const text = readFileSync("/input/" + file, "utf8");
  const lines = text.split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const out: string[] = [];
  for (const line of lines) {
    const stack: string[] = [];
    let ok = true;
    for (const ch of line) {
      if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
      else if (ch === ")" || ch === "]" || ch === "}") {
        const want = ch === ")" ? "(" : ch === "]" ? "[" : "{";
        if (stack.pop() !== want) { ok = false; break; }
      }
    }
    out.push(String(ok && stack.length === 0));
  }
  writeFileSync("/output/" + file.replace(/\.in$/, ".out"), out.length ? out.join("\n") + "\n" : "");
}
