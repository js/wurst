import type Anthropic from "@anthropic-ai/sdk";
import { readFileTool } from "./tools/read-file";
import { writeFileTool } from "./tools/write-file";
import { bashTool } from "./tools/bash";

export interface Tool {
  definition: Anthropic.Tool;
  execute(input: Record<string, string>): Promise<string>
}

// Tool Registry, keyed by name
const registry = new Map<string, Tool>();

function register(tool: Tool) {
  registry.set(tool.definition.name, tool);
}

register(readFileTool);
register(writeFileTool);
register(bashTool);

export const toolDefinitions: Anthropic.Tool[] = [...registry.values()].map((t) => t.definition);

export async function executeTool(name: string, input: Record<string, string>): Promise<string> {
  const tool = registry.get(name);
  if (!tool) {
    console.error("Unknown tool", name);
    return `Error: unknown tool "${name}"`;
  }

  try {
    const result = await tool.execute(input);
    return result;
  } catch (error: any) {
    console.error("Error during tool call:", error)
    return `Error: ${error.message}`;
  }
}
