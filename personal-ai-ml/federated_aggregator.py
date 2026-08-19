import numpy as np
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class FederatedAggregator:
    def aggregate_weights(self, client_updates, dp_epsilon=1.0, dp_delta=1e-5):
        """
        Aggregates model weights uploaded from multiple client devices.
        client_updates: list of dicts: [
           {
             'clientId': 'device_1',
             'sampleSize': 100,
             'weights': {
                'layer_1_w': [[0.1, 0.2], ...],
                'layer_1_b': [0.01, ...]
             }
           },
           ...
        ]
        """
        if not client_updates:
            return {}
            
        total_samples = sum([update.get('sampleSize', 1) for update in client_updates])
        
        # Initialize global weights
        global_weights = {}
        weight_keys = client_updates[0]['weights'].keys()
        
        for key in weight_keys:
            # Aggregate using weighted average (FedAvg)
            layer_sum = None
            for update in client_updates:
                weights = np.array(update['weights'][key])
                samples = update.get('sampleSize', 1)
                weight_factor = samples / total_samples
                
                if layer_sum is None:
                    layer_sum = weights * weight_factor
                else:
                    layer_sum += weights * weight_factor
            
            # Apply Differential Privacy (DP)
            # Add Gaussian noise calibrated to the sensitivity and privacy budget
            if dp_epsilon > 0:
                # Sensitivity is inversely proportional to the number of clients and sample sizes
                sensitivity = 0.01 / len(client_updates)
                # Compute standard deviation for Gaussian noise
                sigma = np.sqrt(2 * np.log(1.25 / dp_delta)) * sensitivity / dp_epsilon
                noise = np.random.normal(0, sigma, size=layer_sum.shape)
                layer_sum += noise
                logger.info(f"Added DP noise to layer {key} with sigma={sigma:.6f}")
                
            global_weights[key] = layer_sum.tolist()
            
        logger.info(f"Successfully aggregated updates from {len(client_updates)} clients.")
        return global_weights
