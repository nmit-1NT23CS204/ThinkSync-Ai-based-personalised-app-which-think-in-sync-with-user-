import redis from '../config/redis.js';

export const trackPrivacyBudget = (cost = 0.05) => {
  return async (req, res, next) => {
    try {
      const user = req.user;
      if (!user) return next();

      const today = new Date().toISOString().split('T')[0];
      const key = `privacy:${user.id}:${today}`;

      const dailyBudget = user.Profile?.privacyLevel === 'high' ? 0.5 : 1.0;

      // Get current consumed value from Redis
      let consumed = parseFloat(await redis.get(key) || '0');

      // If budget already exceeded, set flag to fallback to generic recommendations
      if (consumed >= dailyBudget) {
        req.privacyBudgetExceeded = true;
        res.setHeader('X-Privacy-Budget-Alert', 'Daily budget exceeded. Output is generalized.');
        return next();
      }

      // Accumulate cost via Redis INCRBYFLOAT (atomic, no race condition)
      const newConsumed = await redis.incrbyfloat(key, cost);

      // Set TTL on first write so key auto-expires at midnight
      const ttl = await redis.ttl(key);
      if (ttl < 0) {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setUTCHours(23, 59, 59, 999);
        const secondsUntilMidnight = Math.ceil((midnight - now) / 1000);
        await redis.expire(key, secondsUntilMidnight > 0 ? secondsUntilMidnight : 86400);
      }

      const remaining = Math.max(0, dailyBudget - newConsumed);
      res.setHeader('X-Privacy-Budget-Remaining', remaining.toFixed(3));
      res.setHeader('X-Privacy-Budget-Limit', dailyBudget.toFixed(1));

      req.privacyBudgetExceeded = false;
      req.currentPrivacyBudgetConsumed = newConsumed;

      next();
    } catch (error) {
      next(error);
    }
  };
};
