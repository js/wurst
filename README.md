# wurst

An AI-powered coding assistant that can read files, write files, and run shell commands to help you with your projects. Give it a prompt and it will use Claude AI to understand your request and perform the necessary actions.

## Installation

```bash
bun install
```

## Usage

```bash
bun run src/index.ts "your prompt here"
```

Example:

```bash
bun run src/index.ts "Create a simple Express.js server with a hello world route"
```

## Requirements

- Bun runtime
- Anthropic API key (set in `.env` file as `ANTHROPIC_API_KEY`)

