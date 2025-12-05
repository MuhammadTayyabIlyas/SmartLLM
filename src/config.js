const fs = require('fs');
const path = require('path');
const os = require('os');

const CONFIG_DIR = path.join(os.homedir(), '.openrouter');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

class Config {
  constructor() {
    this.ensureConfigDir();
  }

  ensureConfigDir() {
    if (!fs.existsSync(CONFIG_DIR)) {
      fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }
  }

  load() {
    if (!fs.existsSync(CONFIG_FILE)) {
      return this.getDefaultConfig();
    }

    try {
      const data = fs.readFileSync(CONFIG_FILE, 'utf8');
      return { ...this.getDefaultConfig(), ...JSON.parse(data) };
    } catch (error) {
      console.error('Error reading config file:', error.message);
      return this.getDefaultConfig();
    }
  }

  save(config) {
    try {
      fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
      return true;
    } catch (error) {
      console.error('Error saving config file:', error.message);
      return false;
    }
  }

  getDefaultConfig() {
    return {
      apiKey: process.env.OPENROUTER_API_KEY || '',
      defaultModel: 'openai/gpt-3.5-turbo',
      temperature: 0.7,
      maxTokens: 1000,
      stream: true,
      appName: 'OpenRouter CLI',
      appUrl: 'https://github.com/user/openrouter-cli'
    };
  }

  get(key) {
    const config = this.load();
    return config[key];
  }

  set(key, value) {
    const config = this.load();
    config[key] = value;
    return this.save(config);
  }

  getApiKey() {
    return this.get('apiKey') || process.env.OPENROUTER_API_KEY;
  }

  setApiKey(apiKey) {
    return this.set('apiKey', apiKey);
  }

  exists() {
    return fs.existsSync(CONFIG_FILE);
  }
}

module.exports = new Config();
