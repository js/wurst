import { writeFile, mkdir } from "fs/promises";
import { dirname } from "path";
import type { Tool } from "../tools";

export const writeFileTool: Tool = {
  definition: {
    name: "write_file",
    description:
      "Write content to a file at the given path. Creates the file if it doesn't exist, overwrites if it does. Creates parent directories as needed.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          description: "The path to the file to write",
        },
        content: {
          type: "string",
          description: "The content to write to the file",
        },
      },
      required: ["path", "content"],
    },
  },

  async execute(input: { path: string; content: string }): Promise<string> {
    await mkdir(dirname(input.path), { recursive: true });
    await writeFile(input.path, input.content, "utf-8");
    return `Successfully wrote to ${input.path}`;
  },
};
