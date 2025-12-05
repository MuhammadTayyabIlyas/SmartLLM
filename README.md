# OpenRouter CLI Wrapper

A powerful command-line interface for accessing 300+ LLMs through OpenRouter API.

## Features

- 🚀 Access 300+ language models from one CLI
- 💬 Interactive chat mode
- 🔄 Streaming responses
- ⚙️ Easy configuration management
- 🎨 Beautiful colored output
- 📝 Simple and intuitive commands

## Installation

### 1. Get Your OpenRouter API Key

1. Go to [OpenRouter](https://openrouter.ai/)
2. Sign up or log in
3. Go to [Keys](https://openrouter.ai/keys)
4. Create a new API key

### 2. Install the CLI

```bash
cd ~/openrouter-wrapper
npm install
npm link
```

This will make the `openrouter` (and `or` shorthand) command available globally on your system.

### 3. Configure

```bash
openrouter configure
```

Enter your API key and preferences when prompted.

Alternatively, you can set the API key as an environment variable:

```bash
export OPENROUTER_API_KEY="your-api-key-here"
```

Add this to your `~/.bashrc` or `~/.zshrc` to make it permanent.

## Usage

### 🧠 Smart Ask (NEW - Intelligent Routing)

The `smart-ask` command uses AI to automatically select the best models for your task:

```bash
openrouter smart-ask "Who is the current president of USA?"
```

**How it works:**
1. 🤖 **GPT-5.1** analyzes your question and intelligently selects the 2 most appropriate models
2. 🔄 Both selected models process your query in parallel
3. ⚖️ **Claude 4.5 Opus** evaluates all responses and selects the best answer
4. 🏆 You get the highest quality response with detailed evaluation

**Options:**
- `--verbose` or `-v`: Show the complete selection and evaluation process
- `--show-all`: Display responses from all models, not just the winner

**Examples:**
```bash
# Simple query with verbose output
openrouter smart-ask "Explain quantum entanglement" --verbose

# Coding question with all responses
openrouter smart-ask "Write a Python function to find prime numbers" --show-all

# Complex reasoning task
openrouter smart-ask "What are the ethical implications of AGI?" -v
```

### Quick Ask

Ask a one-time question with a specific model:

```bash
openrouter ask "What is the capital of France?"
```

Or use the short alias:

```bash
or ask "Explain quantum computing in simple terms"
```

### With Options

Specify model, temperature, and other options:

```bash
openrouter ask "Write a Python function to sort a list" \
  --model anthropic/claude-3.5-sonnet \
  --temperature 0.7 \
  --max-tokens 2000
```

### Interactive Chat

Start a conversation:

```bash
openrouter chat
```

Or with a specific model:

```bash
openrouter chat --model openai/gpt-4
```

Type your messages and press Enter. Type `exit` to quit.

### List Available Models

See all available models:

```bash
openrouter models
```

Search for specific models:

```bash
openrouter models --search claude
openrouter models --search gpt
openrouter models --search llama
```

### Configuration Management

View current configuration:

```bash
openrouter show-config
```

Update configuration:

```bash
openrouter configure
```

## Popular Models

Here are some popular models you can use:

**OpenAI:**
- `openai/gpt-4-turbo`
- `openai/gpt-4`
- `openai/gpt-3.5-turbo`

**Anthropic:**
- `anthropic/claude-3.5-sonnet`
- `anthropic/claude-3-opus`
- `anthropic/claude-3-haiku`

**Google:**
- `google/gemini-pro`
- `google/gemini-pro-vision`

**Meta:**
- `meta-llama/llama-3-70b-instruct`
- `meta-llama/llama-3-8b-instruct`

**Mistral:**
- `mistralai/mistral-large`
- `mistralai/mixtral-8x7b-instruct`

## Configuration File

Configuration is stored in `~/.openrouter/config.json`:

```json
{
  "apiKey": "your-api-key",
  "defaultModel": "openai/gpt-3.5-turbo",
  "temperature": 0.7,
  "maxTokens": 1000,
  "stream": true,
  "appName": "OpenRouter CLI",
  "appUrl": "https://github.com/user/openrouter-cli"
}
```

## Using as a Module

You can also use the OpenRouter client in your Node.js applications:

```javascript
const OpenRouterClient = require('./src/OpenRouterClient');

const client = new OpenRouterClient('your-api-key', {
  model: 'openai/gpt-3.5-turbo',
  temperature: 0.7
});

// Simple completion
const response = await client.complete('Hello, how are you?');
console.log(response.choices[0].message.content);

// Chat with history
const messages = [
  { role: 'user', content: 'What is 2+2?' },
  { role: 'assistant', content: '2+2 equals 4.' },
  { role: 'user', content: 'What about 3+3?' }
];
const chatResponse = await client.chat(messages);

// Streaming
await client.streamChat(messages, (chunk) => {
  process.stdout.write(chunk);
});

// List models
const models = await client.listModels();
console.log(models);
```

## Commands Summary

| Command | Alias | Description |
|---------|-------|-------------|
| `openrouter configure` | `config` | Set up API key and preferences |
| `openrouter smart-ask <prompt>` | - | 🧠 **NEW** Intelligent routing with AI model selection |
| `openrouter ask <prompt>` | - | Ask a one-time question with specific model |
| `openrouter chat` | - | Start interactive chat session |
| `openrouter models` | - | List available models |
| `openrouter show-config` | - | Display current configuration |

## Options for `ask` Command

| Option | Description | Example |
|--------|-------------|---------|
| `-m, --model <model>` | Specify model | `--model anthropic/claude-3.5-sonnet` |
| `-t, --temperature <temp>` | Set temperature (0-2) | `--temperature 0.9` |
| `--max-tokens <tokens>` | Set max tokens | `--max-tokens 2000` |
| `--no-stream` | Disable streaming | `--no-stream` |

## Troubleshooting

### Command not found

If `openrouter` command is not found after installation:

```bash
cd ~/openrouter-wrapper
npm link
```

Or check your npm global bin directory is in your PATH:

```bash
npm config get prefix
# Add this to your PATH if needed
export PATH="$(npm config get prefix)/bin:$PATH"
```

### API Key Issues

Make sure your API key is correctly configured:

```bash
openrouter show-config
```

Or set it as an environment variable:

```bash
export OPENROUTER_API_KEY="your-api-key-here"
```

### Rate Limits

OpenRouter has rate limits depending on your plan. If you hit rate limits, wait a moment and try again.

## License

MIT

## Contributing

Feel free to open issues or submit pull requests!
