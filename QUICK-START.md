# 🚀 OpenRouter Smart Ask - Quick Start

## One Command to Rule Them All

```bash
openrouter smart-ask "your question here"
```

That's it! The system automatically:
- 🤖 Analyzes your task
- 🎯 Selects 2 best models
- 🔄 Gets responses from both
- ⚖️ Picks the best answer
- 🏆 Shows you the winner

## Installation

```bash
cd ~/openrouter-wrapper
npm install
npm link
```

## Configuration

```bash
openrouter configure
# Enter your OpenRouter API key from https://openrouter.ai/keys
```

## Basic Examples

### Simple Question
```bash
openrouter smart-ask "What is 2+2?"
```

### Coding Task
```bash
openrouter smart-ask "Write a Python function to reverse a string"
```

### See How It Works
```bash
openrouter smart-ask "Explain black holes" --verbose
```

### Compare All Responses
```bash
openrouter smart-ask "Best practices for REST APIs" --show-all
```

## Available Models (Auto-Selected)

1. **OpenAI GPT-5.1** - General tasks, creative, reasoning
2. **Claude 4.5 Opus** - Deep reasoning, analysis
3. **Gemini 3 Pro** - Multimodal, versatile
4. **Claude 4.5 Sonnet** - Balanced speed/quality
5. **DeepSeek Speciale** - Coding, technical
6. **Mistral Large** - Efficient, balanced
7. **DeepSeek V3.2** - Cost-effective
8. **Gemini Flash** - Fast responses
9. **Qwen3-Max** - Chinese, multilingual

## The Magic ✨

### What GPT-5.1 Does (Selection)
- Reads your question
- Understands what you need
- Picks 2 perfect models
- Sets optimal temperature & tokens

### What Claude 4.5 Opus Does (Judging)
- Reads all responses
- Evaluates quality
- Picks the best one
- Explains why it won

## Options

| Option | What It Does |
|--------|--------------|
| `--verbose` or `-v` | Show the thinking process |
| `--show-all` | Show all model responses |

## When to Use What

| Use Case | Command |
|----------|---------|
| Quick answer | `openrouter smart-ask "question"` |
| See the process | `openrouter smart-ask "question" -v` |
| Compare models | `openrouter smart-ask "question" --show-all` |
| Specific model | `openrouter ask "question" --model model-id` |

## Cost & Speed

- **Time**: 5-15 seconds
- **API Calls**: 3-4 per query
- **Models Used**: Auto-optimized for cost/quality

## Pro Tips 💡

1. For coding → DeepSeek Speciale gets picked
2. For reasoning → Claude Opus gets picked
3. For speed → Gemini Flash gets picked
4. For multilingual → Qwen3-Max gets picked
5. Use `--verbose` to learn the selection logic

## Troubleshooting

**"API key not configured"**
```bash
openrouter configure
```

**"Command not found"**
```bash
cd ~/openrouter-wrapper && npm link
```

**Want to see available models?**
```bash
openrouter models --search claude
```

## Examples by Category

### 💻 Coding
```bash
openrouter smart-ask "Debug this Python code: [paste code]"
openrouter smart-ask "Explain how async/await works"
openrouter smart-ask "Write a binary search in JavaScript"
```

### 🧮 Math/Logic
```bash
openrouter smart-ask "Solve: x² + 5x + 6 = 0"
openrouter smart-ask "Explain the Monty Hall problem"
```

### ✍️ Writing
```bash
openrouter smart-ask "Write a haiku about AI"
openrouter smart-ask "Summarize this article: [text]"
```

### 🌍 General
```bash
openrouter smart-ask "Who won the 2024 Nobel Prize in Physics?"
openrouter smart-ask "Explain quantum computing simply"
```

### 🔬 Research
```bash
openrouter smart-ask "Compare REST vs GraphQL"
openrouter smart-ask "Pros and cons of microservices"
```

## Output Example

```
═══════════════════════════════════════════════════════
           🏆  BEST RESPONSE (Selected by Claude 4.5 Opus)
═══════════════════════════════════════════════════════

Winner: DeepSeek V3.2 Speciale
Model: deepseek/deepseek-v3.2-speciale

[Your answer here - selected as the best by Claude Opus]

─────────────────────────────────────────────────────
📊  Evaluation Details
─────────────────────────────────────────────────────

Why this response won:
[Claude's reasoning about why this answer is best]

Key Strengths:
  • Clear and concise
  • Technically accurate
  • Well-structured
```

## Need Help?

```bash
openrouter --help
openrouter smart-ask --help
```

## Full Documentation

See `SMART-ASK-GUIDE.md` for complete details.

---

**Start asking smarter questions now! 🎯**
