import { readFile } from "fs/promises";
import type { Tool } from "../tools";

export const readFileTool: Tool = {
  definition: {
    name: "read_file",
    description: "Read the contents of a file at the given path. Returns the file content as a string",
    input_schema: {
      type: "object" as const,
      properties: {
        path: {
          type: "string",
          description: "The path to the file to read",
        },
      },
      required: ["path"],
    },
  },

  async execute(input: { path: string; }): Promise<string> {
    const content = await readFile(input.path, "utf8")
    return content;
  }
};
