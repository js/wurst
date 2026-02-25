import Anthropic from "@anthropic-ai/sdk";
import { executeTool, toolDefinitions } from "./tools";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a helpful coding assistant. You have access to tool that let you read files, write files, and run shell commands.

When you need to explore a codebase, start by listing files, then read the relevant ones. Always explain what you're doing and why.`;

export async function agentRunLoop(options: { prompt: string; }): Promise<void> {
  const messages: Anthropic.MessageParam[] = [
    { role: "user", content: options.prompt },
  ]

  while (true) {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools: toolDefinitions,
      messages,
    });

    // print what the model produces
    for (const block of response.content) {
      if (block.type === "text") {
        console.log(block.text);
      }
    }

    if (response.stop_reason === "end_turn") {
      break;
    }

    // collect tool uses and execute
    const toolUseBlocks = response.content.filter((b) => b.type === "tool_use");
    if (toolUseBlocks.length === 0) {
      break;
    }


    // Call the requested tools
    const toolResults: Anthropic.ToolResultBlockParam[] = [];
    for (const toolUse of toolUseBlocks) {
      console.log(`🔘 Running tool ${toolUse.name} `, toolUse.input);
      const result = await executeTool(toolUse.name, toolUse.input);
      toolResults.push({
        type: "tool_result",
        tool_use_id: toolUse.id,
        content: result,
      });
    }

    // Append assistant responses and tool results to the conversation
    messages.push({ role: "assistant", content: response.content });
    messages.push({ role: "user", content: toolResults });
  }
}
