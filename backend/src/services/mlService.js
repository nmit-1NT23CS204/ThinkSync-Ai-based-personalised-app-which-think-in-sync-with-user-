import env from '../config/env.js';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
});

class MLService {
  constructor() {
    this.baseUrl = env.mlServiceUrl;
  }

  async isHealthy() {
    try {
      const response = await fetch(`${this.baseUrl}/health`);
      if (response.ok) {
        const data = await response.json();
        return data.status === 'healthy';
      }
      return false;
    } catch (error) {
      logger.warn(`Python ML Service is unreachable at ${this.baseUrl}: ${error.message}`);
      return false;
    }
  }

  async predict(user, items, interactions, context, weights = null) {
    try {
      const response = await fetch(`${this.baseUrl}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, items, interactions, context, weights })
      });

      if (!response.ok) {
        throw new Error(`ML prediction endpoint returned status ${response.status}`);
      }

      const data = await response.json();
      return data.recommendations;
    } catch (error) {
      logger.error(`Failed to fetch ML predictions: ${error.message}. Falling back to rule-based recommendations.`);
      return null;
    }
  }

  async explain(user, item, context) {
    try {
      const response = await fetch(`${this.baseUrl}/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, item, context })
      });

      if (!response.ok) {
        throw new Error(`ML explanation endpoint returned status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      logger.error(`Failed to fetch ML explanation: ${error.message}. Generating rule-based explanation.`);
      return {
        type: 'feature_importance',
        reasons: [
          { feature: 'fallback_reasons', weight: 0.8, text: `Recommended because it matches your general interests in ${item.category}` }
        ],
        confidence: 0.5
      };
    }
  }

  async sendBanditFeedback(context, category, clicked) {
    try {
      const response = await fetch(`${this.baseUrl}/bandit/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, category, clicked })
      });
      return response.ok;
    } catch (error) {
      logger.error(`Failed to send bandit feedback: ${error.message}`);
      return false;
    }
  }

  async aggregateWeights(updates, epsilon = 1.0, delta = 1e-5) {
    try {
      const response = await fetch(`${this.baseUrl}/aggregate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ updates, epsilon, delta })
      });

      if (!response.ok) {
        throw new Error(`ML aggregation endpoint returned status ${response.status}`);
      }

      const data = await response.json();
      return data.globalWeights;
    } catch (error) {
      logger.error(`Failed to aggregate weights: ${error.message}`);
      return null;
    }
  }
}

export default new MLService();
export { MLService };
