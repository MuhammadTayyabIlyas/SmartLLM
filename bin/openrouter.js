#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const ora = require('ora');
const inquirer = require('inquirer');
const OpenRouterClient = require('../src/OpenRouterClient');
const IntelligentRouter = require('../src/IntelligentRouter');
const config = require('../src/config');

const program = new Command();

program
  .name('openrouter')
  .description('OpenRouter CLI - Access 300+ LLMs from your terminal')
  .version('1.0.0');

// Configure command
program
  .command('configure')
  .alias('config')
  .description('Configure OpenRouter API key and settings')
  .action(async () => {
    const currentConfig = config.load();

    const answers = await inquirer.prompt([
      {
        type: 'password',
        name: 'apiKey',
        message: 'Enter your OpenRouter API key:',
        default: currentConfig.apiKey,
        validate: (input) => input.length > 0 || 'API key is required'
      },
      {
        type: 'input',
        name: 'defaultModel',
        message: 'Default model:',
        default: currentConfig.defaultModel
      },
      {
        type: 'number',
        name: 'temperature',
        message: 'Temperature (0-2):',
        default: currentConfig.temperature,
        validate: (input) => (input >= 0 && input <= 2) || 'Must be between 0 and 2'
      },
      {
        type: 'number',
        name: 'maxTokens',
        message: 'Max tokens:',
        default: currentConfig.maxTokens
      },
      {
        type: 'confirm',
        name: 'stream',
        message: 'Enable streaming responses?',
        default: currentConfig.stream
      }
    ]);

    if (config.save(answers)) {
      console.log(chalk.green('\n✓ Configuration saved successfully!'));
      console.log(chalk.gray(`Config location: ~/.openrouter/config.json`));
    } else {
      console.log(chalk.red('\n✗ Failed to save configuration'));
    }
  });

// Ask command
program
  .command('ask <prompt...>')
  .description('Ask a question to the LLM')
  .option('-m, --model <model>', 'Model to use')
  .option('-t, --temperature <temp>', 'Temperature (0-2)', parseFloat)
  .option('--max-tokens <tokens>', 'Max tokens', parseInt)
  .option('--no-stream', 'Disable streaming')
  .action(async (promptParts, options) => {
    const prompt = promptParts.join(' ');
    const apiKey = config.getApiKey();

    if (!apiKey) {
      console.log(chalk.red('Error: API key not configured'));
      console.log(chalk.yellow('Run: openrouter configure'));
      process.exit(1);
    }

    const currentConfig = config.load();
    const client = new OpenRouterClient(apiKey, currentConfig);

    const spinner = ora('Thinking...').start();

    try {
      if (options.stream !== false && currentConfig.stream) {
        spinner.stop();
        console.log(chalk.cyan('\nResponse:\n'));

        process.stdout.write(chalk.white(''));
        await client.streamChat(
          [{ role: 'user', content: prompt }],
          (chunk) => {
            process.stdout.write(chunk);
          },
          {
            model: options.model,
            temperature: options.temperature,
            maxTokens: options.maxTokens
          }
        );
        console.log('\n');
      } else {
        const response = await client.complete(prompt, {
          model: options.model,
          temperature: options.temperature,
          maxTokens: options.maxTokens
        });

        spinner.succeed('Done');
        console.log(chalk.cyan('\nResponse:\n'));
        console.log(chalk.white(response.choices[0].message.content));
        console.log();
      }
    } catch (error) {
      spinner.fail('Error');
      console.log(chalk.red(`\n${error.message}\n`));
      process.exit(1);
    }
  });

// Chat command (interactive)
program
  .command('chat')
  .description('Start an interactive chat session')
  .option('-m, --model <model>', 'Model to use')
  .action(async (options) => {
    const apiKey = config.getApiKey();

    if (!apiKey) {
      console.log(chalk.red('Error: API key not configured'));
      console.log(chalk.yellow('Run: openrouter configure'));
      process.exit(1);
    }

    const currentConfig = config.load();
    const client = new OpenRouterClient(apiKey, currentConfig);
    const messages = [];

    console.log(chalk.cyan('\n📱 Interactive Chat Mode'));
    console.log(chalk.gray('Type your message and press Enter. Type "exit" to quit.\n'));

    const chat = async () => {
      const { message } = await inquirer.prompt([
        {
          type: 'input',
          name: 'message',
          message: 'You:',
          validate: (input) => input.trim().length > 0 || 'Message cannot be empty'
        }
      ]);

      if (message.toLowerCase() === 'exit') {
        console.log(chalk.yellow('\nGoodbye!\n'));
        process.exit(0);
      }

      messages.push({ role: 'user', content: message });

      const spinner = ora('Thinking...').start();

      try {
        if (currentConfig.stream) {
          spinner.stop();
          console.log(chalk.green('\nAssistant: '));
          process.stdout.write(chalk.white(''));

          const response = await client.streamChat(
            messages,
            (chunk) => {
              process.stdout.write(chunk);
            },
            { model: options.model }
          );

          console.log('\n');
          messages.push({ role: 'assistant', content: response });
        } else {
          const response = await client.chat(messages, { model: options.model });
          const assistantMessage = response.choices[0].message.content;

          spinner.succeed('Done');
          console.log(chalk.green('\nAssistant:'));
          console.log(chalk.white(assistantMessage));
          console.log();

          messages.push({ role: 'assistant', content: assistantMessage });
        }

        chat();
      } catch (error) {
        spinner.fail('Error');
        console.log(chalk.red(`\n${error.message}\n`));
        chat();
      }
    };

    chat();
  });

// List models command
program
  .command('models')
  .description('List available models')
  .option('-s, --search <term>', 'Search models by name')
  .action(async (options) => {
    const apiKey = config.getApiKey();

    if (!apiKey) {
      console.log(chalk.red('Error: API key not configured'));
      console.log(chalk.yellow('Run: openrouter configure'));
      process.exit(1);
    }

    const spinner = ora('Fetching models...').start();
    const client = new OpenRouterClient(apiKey);

    try {
      let models = await client.listModels();

      if (options.search) {
        const searchTerm = options.search.toLowerCase();
        models = models.filter(m =>
          m.id.toLowerCase().includes(searchTerm) ||
          m.name?.toLowerCase().includes(searchTerm)
        );
      }

      spinner.succeed(`Found ${models.length} models`);
      console.log();

      models.slice(0, 50).forEach(model => {
        console.log(chalk.cyan(model.id));
        if (model.name) {
          console.log(chalk.gray(`  Name: ${model.name}`));
        }
        if (model.pricing) {
          console.log(chalk.gray(`  Cost: $${model.pricing.prompt}/1M prompt tokens, $${model.pricing.completion}/1M completion tokens`));
        }
        console.log();
      });

      if (models.length > 50) {
        console.log(chalk.yellow(`... and ${models.length - 50} more models`));
        console.log(chalk.gray('Use --search to filter models\n'));
      }
    } catch (error) {
      spinner.fail('Error');
      console.log(chalk.red(`\n${error.message}\n`));
      process.exit(1);
    }
  });

// Show current config
program
  .command('show-config')
  .description('Show current configuration')
  .action(() => {
    const currentConfig = config.load();
    console.log(chalk.cyan('\nCurrent Configuration:\n'));

    Object.entries(currentConfig).forEach(([key, value]) => {
      if (key === 'apiKey') {
        const masked = value ? `${value.slice(0, 8)}...${value.slice(-4)}` : 'Not set';
        console.log(chalk.white(`${key}: `) + chalk.gray(masked));
      } else {
        console.log(chalk.white(`${key}: `) + chalk.gray(value));
      }
    });
    console.log();
  });

// Smart Ask command - Intelligent routing with GPT-5.1 and Claude Opus judging
program
  .command('smart-ask <prompt...>')
  .description('Intelligently route your question to the best models (uses GPT-5.1 for selection, Claude Opus for judging)')
  .option('-v, --verbose', 'Show detailed process information')
  .option('--show-all', 'Show all model responses, not just the winner')
  .action(async (promptParts, options) => {
    const prompt = promptParts.join(' ');
    const apiKey = config.getApiKey();

    if (!apiKey) {
      console.log(chalk.red('Error: API key not configured'));
      console.log(chalk.yellow('Run: openrouter configure'));
      process.exit(1);
    }

    const currentConfig = config.load();
    const router = new IntelligentRouter(apiKey, currentConfig);

    const mainSpinner = ora('Initializing intelligent routing...').start();

    try {
      mainSpinner.stop();

      const result = await router.smartAsk(prompt, {
        verbose: options.verbose
      });

      // Display results
      console.log(chalk.cyan.bold('\n═══════════════════════════════════════════════════════'));
      console.log(chalk.cyan.bold('           🏆  BEST RESPONSE (Selected by Claude 4.5 Opus)'));
      console.log(chalk.cyan.bold('═══════════════════════════════════════════════════════\n'));

      if (result.judgment.error) {
        console.log(chalk.red(`Error: ${result.judgment.error}\n`));
        process.exit(1);
      }

      console.log(chalk.green.bold(`Winner: ${result.judgment.winnerName}`));
      console.log(chalk.gray(`Model: ${result.judgment.winner}\n`));

      console.log(chalk.white(result.judgment.bestResponse));
      console.log();

      // Show judgment details
      console.log(chalk.cyan('\n─────────────────────────────────────────────────────'));
      console.log(chalk.cyan('📊  Evaluation Details'));
      console.log(chalk.cyan('─────────────────────────────────────────────────────\n'));

      console.log(chalk.yellow('Why this response won:'));
      console.log(chalk.white(result.judgment.reasoning));
      console.log();

      if (result.judgment.strengths) {
        console.log(chalk.yellow('Key Strengths:'));
        result.judgment.strengths.forEach(s => {
          console.log(chalk.white(`  • ${s}`));
        });
        console.log();
      }

      if (result.judgment.comparison) {
        console.log(chalk.yellow('Comparison:'));
        console.log(chalk.white(result.judgment.comparison));
        console.log();
      }

      // Show all responses if requested
      if (options.showAll) {
        console.log(chalk.cyan('\n─────────────────────────────────────────────────────'));
        console.log(chalk.cyan('📝  All Model Responses'));
        console.log(chalk.cyan('─────────────────────────────────────────────────────\n'));

        result.results.forEach((r, i) => {
          if (r.success) {
            const isWinner = r.model === result.judgment.winner;
            const prefix = isWinner ? chalk.green('🏆 ') : chalk.gray('   ');
            console.log(prefix + chalk.bold(r.modelName) + chalk.gray(` (${r.responseTime}ms)`));
            console.log(chalk.gray(`   ${r.model}`));
            console.log(chalk.white(`   ${r.response.substring(0, 200)}...`));
            console.log();
          } else {
            console.log(chalk.red(`✗ ${r.modelName}`));
            console.log(chalk.red(`   Error: ${r.error}`));
            console.log();
          }
        });
      }

      // Summary
      console.log(chalk.cyan('─────────────────────────────────────────────────────'));
      console.log(chalk.gray('💡 Tip: Use --verbose to see the selection process'));
      console.log(chalk.gray('💡 Tip: Use --show-all to see all model responses'));
      console.log(chalk.cyan('─────────────────────────────────────────────────────\n'));

    } catch (error) {
      mainSpinner.fail('Error');
      console.log(chalk.red(`\n${error.message}\n`));
      if (options.verbose) {
        console.log(chalk.gray(error.stack));
      }
      process.exit(1);
    }
  });

program.parse();
