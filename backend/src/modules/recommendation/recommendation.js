import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { trackPrivacyBudget } from '../../middleware/privacy.js';
import { Item, Interaction } from '../../database/models.js';
import getContextSignals from '../../utils/context.js';
import mlService from '../../services/mlService.js';
import recommendationEngine from '../../services/recommendationEngine.js';
import redis from '../../config/redis.js';

const router = express.Router();

const CACHE_TTL = 300; // 5 minutes

// Get hybrid personalized recommendations for a domain
router.get('/', authenticate, trackPrivacyBudget(0.04), async (req, res, next) => {
  try {
    const { domain } = req.query;
    if (!domain) {
      return res.status(400).json({ error: 'Domain query parameter is required' });
    }

    const context = getContextSignals(req);

    // 1. High Privacy Mode / Budget Exceeded override
    if (req.privacyBudgetExceeded || req.user.Profile?.privacyLevel === 'high') {
      console.log('[Recommender] High privacy mode or budget exceeded — returning generic recs.');
      const privateRecs = await recommendationEngine.getPrivateRecommendations(domain, 5);
      return res.json({ source: 'privacy_fallback', recommendations: privateRecs });
    }

    // 2. Check Redis cache
    const cacheKey = `rec:${req.userId}:${domain}`;
    const cached = await redis.get(cacheKey);
    if (cached) {
      return res.json({ source: 'cache', recommendations: JSON.parse(cached) });
    }

    // 3. Fetch full catalog items for this domain
    const items = await Item.findAll({ where: { type: domain } });
    if (!items.length) {
      return res.json({ source: 'empty', recommendations: [] });
    }

    // 4. Fetch recent interactions for context
    const interactions = await Interaction.findAll({
      where: { userId: req.userId },
      limit: 50
    });

    // 5. Try Python ML Service
    const mlHealthy = await mlService.isHealthy();
    if (mlHealthy) {
      console.log('[Recommender] Routing to Python FastAPI ML service...');

      const userPayload = {
        userId: req.user.id,
        interests: req.user.Profile?.interests || { entertainment: [], learning: [], shopping: [] }
      };

      const itemsPayload = items.map(item => ({
        id: item.id,
        title: item.title,
        type: item.type,
        category: item.category,
        genres: item.genres,
        description: item.description,
        price: item.price
      }));

      const interactionsPayload = interactions.map(inter => ({
        userId: inter.userId,
        itemId: inter.itemId,
        domain: inter.domain,
        type: inter.type,
        value: inter.value
      }));

      const exploration = req.user.Profile?.interactionStyle?.explorationLevel || 0.5;
      const weights = { content: 0.3, collaborative: 0.4, bandit: 0.3 };
      if (exploration > 0.7) {
        weights.bandit = 0.5;
        weights.collaborative = 0.25;
        weights.content = 0.25;
      }

      const mlRecommendations = await mlService.predict(
        userPayload, itemsPayload, interactionsPayload, context, weights
      );

      if (mlRecommendations) {
        const enrichedRecs = mlRecommendations
          .filter(rec => items.some(i => i.id === rec.id))
          .map(rec => {
            const catalogItem = items.find(i => i.id === rec.id);
            return { ...catalogItem.toJSON(), score: rec.score, explanation: rec.explanation };
          })
          .slice(0, 5);

        // Cache the result
        await redis.set(cacheKey, JSON.stringify(enrichedRecs), 'EX', CACHE_TTL);

        return res.json({ source: 'python_ml_service', recommendations: enrichedRecs });
      }
    }

    // 6. Fallback to Local Node.js Recommendation Engine
    console.log('[Recommender] Falling back to local JS Recommendation Engine...');
    const localRecs = await recommendationEngine.getLocalRecommendations(req.user, domain, context, 5);

    // Cache the fallback result too
    await redis.set(cacheKey, JSON.stringify(localRecs), 'EX', CACHE_TTL);

    res.json({ source: 'local_js_engine', recommendations: localRecs });
  } catch (error) {
    next(error);
  }
});

export default router;
