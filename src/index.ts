import { agentRunLoop } from "./loop";
const prompt = Bun.argv[2];

if (!prompt) {
  console.error("Usage: bun run src/index.ts <prompt>");
  process.exit(1);
}

console.log("🤖 Agent starting… \n");
await agentRunLoop({ prompt });
console.log(`\n✅ Done.`);
