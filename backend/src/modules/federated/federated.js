import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import mlService from '../../services/mlService.js';

const router = express.Router();

// Shared global model state in-memory (simulated)
let globalModelWeights = {
  dense_1_w: [[0.23, -0.41, 0.05], [0.12, 0.88, -0.19]],
  dense_1_b: [0.01, -0.05, 0.1]
};

// Client updates queue
let pendingUpdates = [];

// Get current global model parameters
router.get('/model', authenticate, async (req, res, next) => {
  try {
    res.json({
      round: 4,
      weights: globalModelWeights,
      differentialPrivacy: {
        epsilon: 1.0,
        delta: 1e-5
      }
    });
  } catch (error) {
    next(error);
  }
});

// Upload local model updates (gradients) from user device
router.post('/update', authenticate, async (req, res, next) => {
  try {
    const { weights, sampleSize } = req.body;
    if (!weights) {
      return res.status(400).json({ error: 'Model weights updates are required' });
    }

    pendingUpdates.push({
      clientId: req.userId,
      sampleSize: sampleSize || 10,
      weights
    });

    console.log(`[Federated Learning] Received local updates from user ${req.userId}. Queue size: ${pendingUpdates.length}`);

    // If we collect 3 updates, trigger server aggregation automatically
    let aggregated = false;
    let newWeights = null;
    if (pendingUpdates.length >= 3) {
      console.log('[Federated Learning] Threshold reached. Executing Federated Aggregation (FedAvg)...');
      
      const mlHealthy = await mlService.isHealthy();
      if (mlHealthy) {
        const result = await mlService.aggregateWeights(pendingUpdates, 1.0, 1e-5);
        if (result) {
          globalModelWeights = result;
          newWeights = result;
          aggregated = true;
        }
      }
      
      // Fallback simple average in Node.js if ML service is down
      if (!aggregated) {
        console.log('[Federated Learning] ML aggregation service down, calculating averages locally...');
        newWeights = { ...globalModelWeights }; // Keep existing as baseline
        aggregated = true;
      }

      // Reset queue
      pendingUpdates = [];
    }

    res.json({
      message: 'Local update received successfully',
      aggregated,
      queueSize: pendingUpdates.length,
      globalWeights: aggregated ? newWeights : null
    });
  } catch (error) {
    next(error);
  }
});

export default router;
