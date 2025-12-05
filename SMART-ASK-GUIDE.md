# 🧠 Smart Ask - Intelligent AI Routing Guide

## Overview

The `smart-ask` command is an intelligent routing system that automatically selects the best AI models for your task and provides the highest quality response.

## How It Works

### Three-Stage Process

1. **🤖 Selection Phase (GPT-5.1)**
   - Analyzes your question
   - Understands the task requirements
   - Selects the 2 most appropriate models from 10 available options
   - Optimizes temperature and token parameters

2. **🔄 Execution Phase (2 Selected Models)**
   - Queries both selected models in parallel
   - Collects responses with timing information
   - Handles failures gracefully

3. **⚖️ Judgment Phase (Claude 4.5 Opus)**
   - Evaluates all successful responses
   - Compares quality, accuracy, completeness
   - Selects the best answer
   - Provides detailed reasoning

## Available Models

The system intelligently chooses from:

1. **OpenAI GPT-5.1** - Flagship model for general tasks, creative writing, complex reasoning
2. **Anthropic Claude 4.5 Opus** - Top reasoning and analysis, detailed explanations
3. **Google Gemini 3 Pro** - Top multimodal, diverse tasks, general knowledge
4. **Anthropic Claude 4.5 Sonnet** - Balanced speed and quality
5. **DeepSeek V3.2 Speciale** - Coding and technical tasks, debugging
6. **Mistral Large 2411** - MoE efficiency, balanced performance
7. **DeepSeek V3.2** - Cost-effective, high volume
8. **Google Gemini 2.5 Flash** - Fast responses, high volume
9. **Qwen3-Max** - Chinese flagship, multilingual, translation

## Usage Examples

### Basic Usage
```bash
openrouter smart-ask "What is the capital of France?"
```

### Verbose Mode (See Selection Process)
```bash
openrouter smart-ask "Explain quantum entanglement" --verbose
```

Output shows:
- 🧠 Task analysis and model selection reasoning
- 📊 Which models were selected and why
- ⚙️ Parameter settings (temperature, tokens) and rationale
- 🔄 Response times from each model
- ⚖️ Evaluation by Claude Opus

### Show All Responses
```bash
openrouter smart-ask "Write a sorting algorithm in Python" --show-all
```

Shows responses from both models with:
- 🏆 Winner indicator
- Response times
- Preview of each response
- Detailed comparison

### Combined Options
```bash
openrouter smart-ask "What are the ethical implications of AI?" -v --show-all
```

## Use Cases

### 🖥️ Coding Questions
```bash
openrouter smart-ask "Write a Python function to find prime numbers"
```
→ Likely selects: DeepSeek Speciale + Claude Opus

### 🧮 Math/Logic Problems
```bash
openrouter smart-ask "Solve this calculus problem: ∫x²dx"
```
→ Likely selects: Claude Opus + GPT-5.1

### ✍️ Creative Writing
```bash
openrouter smart-ask "Write a short story about a time traveler"
```
→ Likely selects: GPT-5.1 + Claude Opus

### 🌍 General Knowledge
```bash
openrouter smart-ask "Who is the current president of USA?"
```
→ Likely selects: Gemini Flash + Sonnet (fast models)

### 🔬 Research/Analysis
```bash
openrouter smart-ask "Analyze the economic impact of renewable energy"
```
→ Likely selects: Claude Opus + GPT-5.1

### 🌐 Multilingual/Translation
```bash
openrouter smart-ask "Translate this to Chinese and explain cultural nuances"
```
→ Likely selects: Qwen3-Max + Gemini Pro

## Output Format

### Standard Output
```
═══════════════════════════════════════════════════════
           🏆  BEST RESPONSE (Selected by Claude 4.5 Opus)
═══════════════════════════════════════════════════════

Winner: [Model Name]
Model: [model-id]

[Best Response Content]

─────────────────────────────────────────────────────
📊  Evaluation Details
─────────────────────────────────────────────────────

Why this response won:
[Detailed reasoning from Claude Opus]

Key Strengths:
  • [Strength 1]
  • [Strength 2]
  • [Strength 3]

Comparison:
[Comparison of all responses]
```

## Tips

1. **Use `--verbose`** for understanding the selection logic
2. **Use `--show-all`** when you want to compare multiple perspectives
3. **For simple queries**, the system automatically selects faster models
4. **For complex tasks**, the system prioritizes quality over speed
5. **Coding questions** automatically route to DeepSeek Speciale
6. **The system learns** from the task description to optimize selection

## Command Options

| Option | Short | Description |
|--------|-------|-------------|
| `--verbose` | `-v` | Show detailed selection and evaluation process |
| `--show-all` | - | Display all model responses, not just winner |

## Performance

- **Average time**: 5-15 seconds (depends on models selected)
- **API calls**: 3-4 calls per query (selection + 2 models + judgment)
- **Cost**: Varies based on selected models (automatically optimized)

## Comparison with Regular `ask` Command

| Feature | `ask` | `smart-ask` |
|---------|-------|-------------|
| Model selection | Manual | Automatic |
| Quality assurance | None | Claude Opus evaluation |
| Multiple perspectives | No | Yes (2 models) |
| Optimized parameters | Manual | Automatic |
| Best for | Known requirements | Unknown/complex tasks |

## Error Handling

- If model selection fails → Falls back to GPT-5.1 + Claude Sonnet
- If one model fails → Uses successful response
- If all models fail → Clear error message with details
- Network issues → Automatic retry with fallback

## Advanced Features

### Model Selection Intelligence

The GPT-5.1 selector considers:
- Task complexity
- Required expertise (coding, reasoning, creative)
- Speed vs quality tradeoffs
- Cost efficiency
- Language requirements
- Domain specialization

### Response Evaluation Criteria

Claude 4.5 Opus judges based on:
1. Accuracy and correctness
2. Completeness and thoroughness
3. Clarity and coherence
4. Helpfulness and relevance
5. Conciseness without sacrificing quality

## Future Enhancements

Planned features:
- Custom model pools
- User feedback learning
- Cost optimization mode
- Specialized routing profiles
- Batch processing support

## Troubleshooting

### "No endpoints found" error
Some models may not be available. The system will use available alternatives.

### Slow responses
Models are queried in parallel. Slow responses indicate API latency or complex queries requiring more processing time.

### Unexpected model selection
Use `--verbose` to see the reasoning. The selector optimizes for task requirements, not just popularity.

## Examples of Intelligent Routing

| Query Type | Likely Model 1 | Likely Model 2 | Reason |
|------------|----------------|----------------|--------|
| "Debug this code" | DeepSeek Speciale | Claude Opus | Coding + reasoning |
| "Quick fact check" | Gemini Flash | Sonnet | Speed optimized |
| "Detailed analysis" | Claude Opus | GPT-5.1 | Quality focused |
| "Chinese translation" | Qwen3-Max | Gemini Pro | Language specialized |
| "Cost-effective query" | DeepSeek V3.2 | Gemini Flash | Budget optimized |

---

**Happy intelligent querying! 🚀**
