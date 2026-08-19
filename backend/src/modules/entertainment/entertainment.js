import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Item, Interaction } from '../../database/models.js';
import getContextSignals from '../../utils/context.js';
import emitter from '../../events/emitter.js';

const router = express.Router();

// Get entertainment catalog items
router.get('/catalog', authenticate, async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = { type: 'entertainment' };
    if (category) where.category = category;

    const items = await Item.findAll({ where });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

// Get detailed item view and track view interaction
router.get('/catalog/:id', authenticate, async (req, res, next) => {
  try {
    const item = await Item.findOne({ where: { id: req.params.id, type: 'entertainment' } });
    if (!item) {
      return res.status(404).json({ error: 'Movie/Show not found' });
    }

    const context = getContextSignals(req);

    // Log view interaction
    await Interaction.create({
      userId: req.userId,
      itemId: item.id,
      domain: 'entertainment',
      type: 'view',
      context
    });

    // Emit event for real-time cross-domain preference learning
    emitter.emit('item_viewed', { userId: req.userId, item });

    res.json(item);
  } catch (error) {
    next(error);
  }
});

// Record play progression
router.post('/catalog/:id/play', authenticate, async (req, res, next) => {
  try {
    const { position, duration } = req.body;
    const item = await Item.findOne({ where: { id: req.params.id, type: 'entertainment' } });
    if (!item) {
      return res.status(404).json({ error: 'Movie/Show not found' });
    }

    const context = getContextSignals(req);
    const progress = duration ? position / duration : 0;

    const interaction = await Interaction.create({
      userId: req.userId,
      itemId: item.id,
      domain: 'entertainment',
      type: 'watch_progress',
      value: { position, duration, progressPercent: Math.round(progress * 100) },
      context
    });

    res.json({
      message: 'Watch progress updated successfully',
      interaction
    });
  } catch (error) {
    next(error);
  }
});

// Rate item
router.post('/catalog/:id/rate', authenticate, async (req, res, next) => {
  try {
    const { rating } = req.body;
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be an integer between 1 and 5' });
    }

    const item = await Item.findOne({ where: { id: req.params.id, type: 'entertainment' } });
    if (!item) {
      return res.status(404).json({ error: 'Movie/Show not found' });
    }

    const context = getContextSignals(req);

    const interaction = await Interaction.create({
      userId: req.userId,
      itemId: item.id,
      domain: 'entertainment',
      type: 'rate',
      value: { rating },
      context
    });

    res.json({
      message: 'Rating submitted successfully',
      interaction
    });
  } catch (error) {
    next(error);
  }
});

export default router;
