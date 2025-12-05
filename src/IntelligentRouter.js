const OpenRouterClient = require('./OpenRouterClient');

class IntelligentRouter {
  constructor(apiKey, options = {}) {
    this.client = new OpenRouterClient(apiKey, options);

    // Available models with their specializations
    this.availableModels = [
      {
        id: 'openai/gpt-5.1',
        name: 'OpenAI GPT-5.1',
        specialty: 'Flagship model - best for general tasks, creative writing, complex reasoning',
        strengths: ['general', 'creative', 'reasoning', 'writing', 'analysis']
      },
      {
        id: 'anthropic/claude-4.5-opus',
        name: 'Anthropic Claude 4.5 Opus',
        specialty: 'Top reasoning and analysis - best for complex logic, detailed explanations',
        strengths: ['reasoning', 'analysis', 'logic', 'explanation', 'research']
      },
      {
        id: 'google/gemini-3-pro',
        name: 'Google Gemini 3 Pro',
        specialty: 'Top multimodal - best for diverse tasks, general knowledge',
        strengths: ['multimodal', 'general', 'knowledge', 'versatile']
      },
      {
        id: 'anthropic/claude-4.5-sonnet',
        name: 'Anthropic Claude 4.5 Sonnet',
        specialty: 'Balanced speed and quality - best for balanced tasks',
        strengths: ['balanced', 'speed', 'quality', 'efficient', 'general']
      },
      {
        id: 'deepseek/deepseek-v3.2-speciale',
        name: 'DeepSeek V3.2 Speciale',
        specialty: 'Coding and technical - best for programming, debugging, technical documentation',
        strengths: ['coding', 'programming', 'technical', 'debugging', 'algorithms']
      },
      {
        id: 'mistralai/mistral-large-2411',
        name: 'Mistral Large 2411',
        specialty: 'MoE efficiency - best for efficient processing, balanced performance',
        strengths: ['efficient', 'balanced', 'general', 'fast']
      },
      {
        id: 'deepseek/deepseek-v3.2',
        name: 'DeepSeek V3.2',
        specialty: 'Cost-effective - best for budget-conscious tasks, high volume',
        strengths: ['cost-effective', 'cheap', 'efficient', 'high-volume']
      },
      {
        id: 'google/gemini-2.5-flash',
        name: 'Google Gemini 2.5 Flash',
        specialty: 'Fast and high volume - best for quick responses, batch processing',
        strengths: ['fast', 'quick', 'high-volume', 'batch', 'simple']
      },
      {
        id: 'qwen/qwen3-max',
        name: 'Qwen3-Max',
        specialty: 'Chinese flagship and multilingual - best for Chinese language, translation',
        strengths: ['chinese', 'multilingual', 'translation', 'language', 'international']
      }
    ];
  }

  /**
   * Use GPT-5.1 to analyze the task and select the two best models
   */
  async selectModels(userPrompt) {
    const selectionPrompt = `You are an expert AI model router. Analyze the following user task and select the TWO most appropriate models from the available options. Also suggest optimal temperature and max_tokens settings.

User Task: "${userPrompt}"

Available Models:
${this.availableModels.map((m, i) => `${i + 1}. ${m.id} - ${m.specialty}`).join('\n')}

Analyze the task and respond in this EXACT JSON format (no markdown, no code blocks, just pure JSON):
{
  "reasoning": "Brief explanation of why these models were chosen",
  "primary_model": {
    "id": "model-id-here",
    "reason": "Why this model is best for this task"
  },
  "secondary_model": {
    "id": "different-model-id-here",
    "reason": "Why this model provides good alternative perspective"
  },
  "parameters": {
    "temperature": 0.7,
    "max_tokens": 2000,
    "reasoning": "Why these parameters"
  }
}

Requirements:
- Select TWO different models
- Consider task complexity, required expertise, speed vs quality tradeoffs
- For coding tasks, prioritize DeepSeek Speciale
- For reasoning tasks, prioritize Claude Opus or GPT-5.1
- For simple/quick tasks, consider Grok Fast or Gemini Flash
- For multilingual/Chinese tasks, consider Qwen3-Max
- Return ONLY valid JSON, no other text`;

    try {
      const response = await this.client.complete(selectionPrompt, {
        model: 'openai/gpt-5.1',
        temperature: 0.3,
        maxTokens: 1000
      });

      const content = response.choices[0].message.content.trim();

      // Remove markdown code blocks if present
      let jsonContent = content;
      if (content.includes('```')) {
        const match = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
        if (match) {
          jsonContent = match[1];
        }
      }

      const selection = JSON.parse(jsonContent);

      return {
        reasoning: selection.reasoning,
        models: [
          {
            id: selection.primary_model.id,
            reason: selection.primary_model.reason,
            isPrimary: true
          },
          {
            id: selection.secondary_model.id,
            reason: selection.secondary_model.reason,
            isPrimary: false
          }
        ],
        parameters: selection.parameters
      };
    } catch (error) {
      console.error('Error in model selection:', error.message);

      // Fallback to safe defaults
      return {
        reasoning: 'Using fallback selection due to error',
        models: [
          {
            id: 'openai/gpt-5.1',
            reason: 'Flagship model - good for general tasks',
            isPrimary: true
          },
          {
            id: 'anthropic/claude-4.5-sonnet',
            reason: 'Balanced performance - good alternative',
            isPrimary: false
          }
        ],
        parameters: {
          temperature: 0.7,
          max_tokens: 2000,
          reasoning: 'Default parameters'
        }
      };
    }
  }

  /**
   * Query both selected models in parallel
   */
  async queryModels(userPrompt, selectedModels, parameters) {
    const results = [];

    for (const modelInfo of selectedModels) {
      try {
        const startTime = Date.now();
        const response = await this.client.complete(userPrompt, {
          model: modelInfo.id,
          temperature: parameters.temperature,
          maxTokens: parameters.max_tokens
        });
        const endTime = Date.now();

        results.push({
          model: modelInfo.id,
          modelName: this.availableModels.find(m => m.id === modelInfo.id)?.name || modelInfo.id,
          reason: modelInfo.reason,
          isPrimary: modelInfo.isPrimary,
          response: response.choices[0].message.content,
          responseTime: endTime - startTime,
          success: true
        });
      } catch (error) {
        results.push({
          model: modelInfo.id,
          modelName: this.availableModels.find(m => m.id === modelInfo.id)?.name || modelInfo.id,
          reason: modelInfo.reason,
          isPrimary: modelInfo.isPrimary,
          error: error.message,
          success: false
        });
      }
    }

    return results;
  }

  /**
   * Use Claude 4.5 Opus as a judge to select the best answer
   */
  async judgeResponses(userPrompt, modelResults) {
    const successfulResults = modelResults.filter(r => r.success);

    if (successfulResults.length === 0) {
      return {
        error: 'All models failed to respond',
        allResults: modelResults
      };
    }

    if (successfulResults.length === 1) {
      return {
        bestResponse: successfulResults[0].response,
        winner: successfulResults[0].model,
        winnerName: successfulResults[0].modelName,
        reasoning: 'Only one model provided a successful response',
        allResults: modelResults
      };
    }

    const judgePrompt = `You are an expert AI response evaluator. Compare the following responses to a user's question and select the BEST one.

User Question: "${userPrompt}"

${successfulResults.map((r, i) => `
Response ${i + 1} - ${r.modelName} (${r.model}):
${r.response}
---
`).join('\n')}

Evaluate based on:
1. Accuracy and correctness
2. Completeness and thoroughness
3. Clarity and coherence
4. Helpfulness and relevance
5. Conciseness without sacrificing quality

Respond in this EXACT JSON format (no markdown, just pure JSON):
{
  "winner_index": ${successfulResults.length > 1 ? '0 or 1 or 2...' : '0'},
  "reasoning": "Detailed explanation of why this response is best",
  "strengths": ["strength1", "strength2"],
  "comparison": "Brief comparison of the responses"
}

Return ONLY valid JSON, no other text.`;

    try {
      const judgeResponse = await this.client.complete(judgePrompt, {
        model: 'anthropic/claude-4.5-opus',
        temperature: 0.2,
        maxTokens: 1500
      });

      const content = judgeResponse.choices[0].message.content.trim();

      // Remove markdown code blocks if present
      let jsonContent = content;
      if (content.includes('```')) {
        const match = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
        if (match) {
          jsonContent = match[1];
        }
      }

      const judgment = JSON.parse(jsonContent);

      const winner = successfulResults[judgment.winner_index];

      return {
        bestResponse: winner.response,
        winner: winner.model,
        winnerName: winner.modelName,
        reasoning: judgment.reasoning,
        strengths: judgment.strengths,
        comparison: judgment.comparison,
        allResults: modelResults
      };
    } catch (error) {
      console.error('Error in judging:', error.message);

      // Fallback to primary model
      const primary = successfulResults.find(r => r.isPrimary) || successfulResults[0];
      return {
        bestResponse: primary.response,
        winner: primary.model,
        winnerName: primary.modelName,
        reasoning: 'Selected primary model due to judging error',
        allResults: modelResults
      };
    }
  }

  /**
   * Main intelligent routing function
   */
  async smartAsk(userPrompt, options = {}) {
    const verbose = options.verbose || false;

    // Step 1: Select models using GPT-5.1
    if (verbose) console.log('\n🧠 Analyzing task and selecting optimal models...\n');
    const selection = await this.selectModels(userPrompt);

    if (verbose) {
      console.log(`📊 Model Selection Reasoning: ${selection.reasoning}\n`);
      console.log(`🎯 Selected Models:`);
      selection.models.forEach((m, i) => {
        console.log(`   ${i + 1}. ${m.id}`);
        console.log(`      Reason: ${m.reason}`);
      });
      console.log(`\n⚙️  Parameters: temp=${selection.parameters.temperature}, tokens=${selection.parameters.max_tokens}`);
      console.log(`   ${selection.parameters.reasoning}\n`);
    }

    // Step 2: Query both models
    if (verbose) console.log('🔄 Querying selected models...\n');
    const results = await this.queryModels(userPrompt, selection.models, selection.parameters);

    if (verbose) {
      console.log('📥 Responses received:');
      results.forEach((r, i) => {
        if (r.success) {
          console.log(`   ✓ ${r.modelName} (${r.responseTime}ms)`);
        } else {
          console.log(`   ✗ ${r.modelName} - Error: ${r.error}`);
        }
      });
      console.log();
    }

    // Step 3: Judge responses using Claude 4.5 Opus
    if (verbose) console.log('⚖️  Evaluating responses with Claude 4.5 Opus...\n');
    const judgment = await this.judgeResponses(userPrompt, results);

    return {
      selection: selection,
      results: results,
      judgment: judgment
    };
  }
}

module.exports = IntelligentRouter;
