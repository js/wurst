import type { Tool } from "../tools";

export const bashTool: Tool = {
  definition: {
    name: "bash",
    description:
      "Run a shell command and return its output (stdout + stderr combined).",
    input_schema: {
      type: "object" as const,
      properties: {
        command: {
          type: "string",
          description: "The shell command to run",
        },
      },
      required: ["command"],
    },
  },

  async execute(input: { command: string }): Promise<string> {
    const proc = Bun.spawn(["bash", "-c", input.command], {
      stdout: "pipe",
      stderr: "pipe",
    });

    const stdout = await new Response(proc.stdout).text();
    const stderr = await new Response(proc.stderr).text();
    const exitCode = await proc.exited;

    const parts: string[] = [];
    if (stdout) parts.push(stdout);
    if (stderr) parts.push(`[stderr]: ${stderr}`);
    parts.push(`[exit code: ${exitCode}]`);

    return parts.join("\n");
  },
};
