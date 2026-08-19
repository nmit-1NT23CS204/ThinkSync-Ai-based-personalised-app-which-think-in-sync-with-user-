import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Item } from '../../database/models.js';
import mlService from '../../services/mlService.js';
import getContextSignals from '../../utils/context.js';

const router = express.Router();

// Explain recommendation
router.get('/explain/:itemId', authenticate, async (req, res, next) => {
  try {
    const item = await Item.findByPk(req.params.itemId);
    if (!item) {
      return res.status(404).json({ error: 'Item not found in catalogs' });
    }

    const context = getContextSignals(req);
    
    // Request detailed SHAP-based feature importance weights from Python ML service
    const explanation = await mlService.explain(
      { userId: req.userId, interests: req.user.Profile?.interests || {} },
      item.toJSON(),
      context
    );

    res.json({
      itemId: item.id,
      title: item.title,
      explanation
    });
  } catch (error) {
    next(error);
  }
});

// Personalized Summary Generator (Simulates LLM summaries: e.g. "ELI5" vs "Technical")
router.post('/summary', authenticate, async (req, res, next) => {
  try {
    const { itemId, style } = req.body; // style: "eli5" | "technical" | "standard"
    
    const item = await Item.findByPk(itemId);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const userStyle = style || (req.user.Profile?.ageGroup === '18-25' ? 'eli5' : 'technical');
    
    let summary = item.description;
    
    if (userStyle === 'eli5') {
      summary = `[ELI5 Mode] Basically, ${item.title} is all about making ${item.category} super simple to understand! We bypass all the scary math terms and explain how things work using simple, real-world analogies. Perfect for a quick, fun digest.`;
    } else if (userStyle === 'technical') {
      summary = `[Deep Technical Spec] ${item.title} (${item.category}). Target audience: analytical professionals. Key modules cover algorithmic fundamentals, mathematical proofs, and optimizations. Requires prerequisites: linear algebra and introductory statistics. Estimated commitment: 6-8 hours/week.`;
    }

    res.json({
      itemId: item.id,
      style: userStyle,
      summary
    });
  } catch (error) {
    next(error);
  }
});

export default router;
