# 🏗️ Intelligent Router Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INPUT                               │
│           "Write a Python function to find primes"               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    STAGE 1: SELECTION                            │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              GPT-5.1 (Selector Agent)                    │   │
│  │                                                           │   │
│  │  Input: User query + 9 available models                  │   │
│  │  Process: Analyze task type, complexity, requirements    │   │
│  │  Output: 2 selected models + optimized parameters        │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  Models Pool:                                                    │
│  • OpenAI GPT-5.1         • Mistral Large 2411                  │
│  • Claude 4.5 Opus        • DeepSeek V3.2                       │
│  • Gemini 3 Pro           • Gemini 2.5 Flash                    │
│  • Claude 4.5 Sonnet      • Qwen3-Max                           │
│  • DeepSeek V3.2 Speciale                                       │
│                                                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
              ┌──────────────────────────────┐
              │   Selected: DeepSeek Speciale │
              │   Selected: Claude Opus       │
              │   Temp: 0.2, Tokens: 300      │
              └──────────────┬───────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    STAGE 2: EXECUTION                            │
│                                                                   │
│  ┌──────────────────────────┐    ┌──────────────────────────┐  │
│  │  Model 1: DeepSeek       │    │  Model 2: Claude Opus    │  │
│  │  Speciale                │    │                          │  │
│  │                          │    │                          │  │
│  │  Query: User prompt      │    │  Query: User prompt      │  │
│  │  Params: temp=0.2        │    │  Params: temp=0.2        │  │
│  │         tokens=300       │    │         tokens=300       │  │
│  │                          │    │                          │  │
│  │  [Processing...]         │    │  [Processing...]         │  │
│  │                          │    │                          │  │
│  └──────────┬───────────────┘    └──────────┬───────────────┘  │
│             │                               │                   │
│             │   Parallel Execution          │                   │
│             ▼                               ▼                   │
│  ┌──────────────────────────┐    ┌──────────────────────────┐  │
│  │  Response 1              │    │  Response 2              │  │
│  │  Time: 9029ms            │    │  Time: 7234ms            │  │
│  │  Success: ✓              │    │  Success: ✓              │  │
│  └──────────────────────────┘    └──────────────────────────┘  │
│                                                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
              ┌──────────────────────────────┐
              │   Both Responses Collected    │
              │   Ready for Evaluation        │
              └──────────────┬───────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    STAGE 3: JUDGMENT                             │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │          Claude 4.5 Opus (Judge Agent)                   │   │
│  │                                                           │   │
│  │  Input: User query + All responses                       │   │
│  │  Process: Evaluate based on 5 criteria:                  │   │
│  │           1. Accuracy & Correctness                      │   │
│  │           2. Completeness & Thoroughness                 │   │
│  │           3. Clarity & Coherence                         │   │
│  │           4. Helpfulness & Relevance                     │   │
│  │           5. Conciseness without sacrificing quality     │   │
│  │  Output: Winner + detailed reasoning                     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FINAL OUTPUT                                │
│                                                                   │
│  🏆 Winner: DeepSeek V3.2 Speciale                              │
│                                                                   │
│  Response: [The best answer to user's question]                  │
│                                                                   │
│  📊 Evaluation:                                                  │
│  • Why it won: Superior code quality, clear comments            │
│  • Strengths: Efficient algorithm, handles edge cases           │
│  • Comparison: More Pythonic than Claude's response             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
User Query
    │
    ├─> [1] Selection Phase (GPT-5.1)
    │       ├─ Analyze: Task type, complexity, domain
    │       ├─ Match: Against model specializations
    │       ├─ Optimize: Temperature, max_tokens
    │       └─ Output: 2 models + parameters + reasoning
    │
    ├─> [2] Execution Phase (2 Selected Models)
    │       ├─ Model A: Query with optimized params ──┐
    │       ├─ Model B: Query with optimized params ──┤
    │       │                                          │
    │       │   (Parallel Execution)                   │
    │       │                                          │
    │       ├─ Response A + timing + metadata ◄───────┤
    │       └─ Response B + timing + metadata ◄───────┘
    │
    ├─> [3] Judgment Phase (Claude Opus)
    │       ├─ Compare: All successful responses
    │       ├─ Evaluate: Using 5 criteria
    │       ├─ Select: Best response
    │       └─ Output: Winner + reasoning + comparison
    │
    └─> [4] Presentation
            └─ Display: Best answer + evaluation details
```

## Component Interaction

```
┌──────────────────┐
│  CLI Interface   │  (bin/openrouter.js)
│  smart-ask cmd   │
└────────┬─────────┘
         │
         │ creates
         ▼
┌──────────────────┐
│ IntelligentRouter│  (src/IntelligentRouter.js)
│                  │
│  Methods:        │
│  • selectModels  │
│  • queryModels   │
│  • judgeResponses│
│  • smartAsk      │
└────────┬─────────┘
         │
         │ uses
         ▼
┌──────────────────┐
│OpenRouterClient  │  (src/OpenRouterClient.js)
│                  │
│  Methods:        │
│  • complete      │
│  • chat          │
│  • streamChat    │
└────────┬─────────┘
         │
         │ calls
         ▼
┌──────────────────┐
│ OpenRouter API   │
│ (openrouter.ai)  │
│                  │
│  • GPT-5.1       │
│  • Claude Opus   │
│  • Other models  │
└──────────────────┘
```

## Decision Tree

```
                    User Query Received
                           │
                           ▼
                   ┌───────────────┐
                   │  Analyze Task │
                   └───────┬───────┘
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
         ▼                 ▼                 ▼
    Coding Task?     Reasoning Task?    Simple Query?
         │                 │                 │
         YES               YES               YES
         │                 │                 │
         ▼                 ▼                 ▼
   DeepSeek +        Claude Opus +      Gemini Flash +
   Claude Opus       GPT-5.1            Sonnet
         │                 │                 │
         └─────────────────┼─────────────────┘
                           │
                           ▼
                   Execute in Parallel
                           │
                           ▼
                   Collect Responses
                           │
                           ▼
                   Claude Opus Judges
                           │
                           ▼
                     Select Winner
                           │
                           ▼
                    Return to User
```

## Model Selection Logic

```
IF task contains ["code", "function", "debug", "program"]:
    PRIMARY = DeepSeek Speciale
    SECONDARY = Claude Opus OR GPT-5.1

ELSE IF task contains ["analyze", "explain", "reasoning", "complex"]:
    PRIMARY = Claude Opus
    SECONDARY = GPT-5.1

ELSE IF task contains ["chinese", "translate", "multilingual"]:
    PRIMARY = Qwen3-Max
    SECONDARY = Gemini Pro

ELSE IF task is simple OR contains ["quick", "simple", "basic"]:
    PRIMARY = Gemini Flash
    SECONDARY = Claude Sonnet

ELSE IF task contains ["creative", "write", "story"]:
    PRIMARY = GPT-5.1
    SECONDARY = Claude Opus

ELSE:
    PRIMARY = GPT-5.1 (default)
    SECONDARY = Claude Sonnet (balanced)
```

## Error Handling Flow

```
                    API Call Made
                           │
                           ▼
                  ┌────────────────┐
                  │  Success?      │
                  └────────┬───────┘
                           │
                  ┌────────┴────────┐
                  │                 │
                  YES               NO
                  │                 │
                  ▼                 ▼
            Return Result    ┌──────────────┐
                             │ Parse Error? │
                             └──────┬───────┘
                                    │
                           ┌────────┴────────┐
                           │                 │
                           YES               NO
                           │                 │
                           ▼                 ▼
                    Try Remove         Log Error
                    Markdown           Use Fallback
                    Code Blocks
                           │
                           ▼
                    Retry Parse
                           │
                    ┌──────┴──────┐
                    │             │
                    OK            FAIL
                    │             │
                    ▼             ▼
              Return Result   Use Default
```

## Performance Characteristics

```
Metric              │ Typical Value      │ Range
────────────────────┼───────────────────┼──────────────
Total Time          │ 8-12 seconds       │ 5-20 seconds
Selection Time      │ 2-3 seconds        │ 1-5 seconds
Execution Time      │ 3-8 seconds        │ 2-15 seconds
Judgment Time       │ 2-3 seconds        │ 1-5 seconds
────────────────────┼───────────────────┼──────────────
API Calls           │ 3-4 calls          │ 3-4 calls
Tokens Used         │ ~3000-5000         │ Varies by task
Cost per Query      │ $0.01-0.05         │ Depends on models
Success Rate        │ >95%               │ With fallbacks
```

## State Management

```
┌─────────────────────────────────────┐
│         Request State               │
├─────────────────────────────────────┤
│ • userPrompt: string                │
│ • selection: {                      │
│     reasoning: string               │
│     models: Model[]                 │
│     parameters: {                   │
│       temperature: number           │
│       max_tokens: number            │
│       reasoning: string             │
│     }                               │
│   }                                 │
│ • results: ModelResult[]            │
│ • judgment: {                       │
│     bestResponse: string            │
│     winner: string                  │
│     reasoning: string               │
│     strengths: string[]             │
│     comparison: string              │
│     allResults: ModelResult[]       │
│   }                                 │
└─────────────────────────────────────┘
```

## Security Considerations

```
┌─────────────────────────────────────┐
│         Security Layer              │
├─────────────────────────────────────┤
│ • API Key: Stored securely in       │
│   ~/.openrouter/config.json         │
│ • Permissions: File readable by     │
│   user only                         │
│ • API Calls: HTTPS only             │
│ • Input Validation: Basic           │
│ • Output Sanitization: None needed  │
│   (display only)                    │
│ • Rate Limiting: Handled by         │
│   OpenRouter API                    │
└─────────────────────────────────────┘
```

## Scalability

```
Current:
  Single user CLI tool
  Sequential processing per request
  No caching

Potential Enhancements:
  • Request caching
  • Batch processing
  • Multi-user support
  • Distributed execution
  • Model response caching
  • Learning from history
```

## Monitoring Points

```
1. Selection Phase
   ├─ Time taken
   ├─ Models selected
   ├─ Selection confidence
   └─ Fallback triggered?

2. Execution Phase
   ├─ Response times per model
   ├─ Success/failure rates
   ├─ Token usage
   └─ Error types

3. Judgment Phase
   ├─ Evaluation time
   ├─ Winner selection
   ├─ Judgment confidence
   └─ Score distribution

4. Overall
   ├─ End-to-end latency
   ├─ User satisfaction
   ├─ Cost per query
   └─ Model win rates
```

---

**Architecture Version**: 1.0.0
**Last Updated**: December 5, 2025
