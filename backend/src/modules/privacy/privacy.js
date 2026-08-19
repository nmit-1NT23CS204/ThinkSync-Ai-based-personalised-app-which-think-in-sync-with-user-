import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Interaction, Profile } from '../../database/models.js';
import redis from '../../config/redis.js';

const router = express.Router();

// Get daily privacy budget details (stored in Redis)
router.get('/budget', authenticate, async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const key = `privacy:${req.userId}:${today}`;

    const dailyBudget = req.user.Profile?.privacyLevel === 'high' ? 0.5 : 1.0;

    // Get current consumed value from Redis (defaults to 0)
    const rawConsumed = await redis.get(key);
    const consumed = rawConsumed ? parseFloat(rawConsumed) : 0;

    // Ensure expiry is set for the key (end of today in UTC)
    const now = new Date();
    const midnight = new Date(now);
    midnight.setUTCHours(23, 59, 59, 999);
    const ttl = Math.ceil((midnight - now) / 1000);
    if (!rawConsumed) {
      await redis.set(key, '0', 'EX', ttl > 0 ? ttl : 86400);
    }

    res.json({
      date: today,
      dailyBudget,
      consumed,
      remaining: Math.max(0, dailyBudget - consumed),
      exceeded: consumed >= dailyBudget,
      percentUsed: Math.round((consumed / dailyBudget) * 100)
    });
  } catch (error) {
    next(error);
  }
});

// Update privacy configurations
router.put('/settings', authenticate, async (req, res, next) => {
  try {
    const { privacyLevel, dataSharing } = req.body;

    const profile = await Profile.findOne({ where: { userId: req.userId } });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    if (privacyLevel !== undefined) profile.privacyLevel = privacyLevel;
    if (dataSharing !== undefined) profile.dataSharing = dataSharing;

    await profile.save();

    res.json({
      message: 'Privacy configurations updated successfully',
      privacyLevel: profile.privacyLevel,
      dataSharing: profile.dataSharing
    });
  } catch (error) {
    next(error);
  }
});

// GDPR Data Erasure (Right to be Forgotten)
router.post('/erasure', authenticate, async (req, res, next) => {
  try {
    // Delete all interactions from PostgreSQL
    const deletedInteractionsCount = await Interaction.destroy({ where: { userId: req.userId } });

    // Clear privacy budget keys in Redis
    const today = new Date().toISOString().split('T')[0];
    await redis.del(`privacy:${req.userId}:${today}`);

    // Reset profile interests and stats
    const profile = await Profile.findOne({ where: { userId: req.userId } });
    if (profile) {
      profile.interests = { entertainment: [], learning: [], shopping: [] };
      profile.engagementLevel = { overall: 0.1, byDomain: { entertainment: 0.1, education: 0.1, ecommerce: 0.1 } };
      await profile.save();
    }

    // Clear any recommendation cache for this user
    const recKeys = await redis.keys(`rec:${req.userId}:*`);
    if (recKeys.length > 0) await redis.del(...recKeys);

    res.json({
      message: 'GDPR Right-to-be-Forgotten request processed successfully. Your behavioral digital footprint has been deleted.',
      deletedInteractionsCount
    });
  } catch (error) {
    next(error);
  }
});

export default router;
