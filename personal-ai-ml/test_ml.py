import unittest
from recommender import ContentBasedRecommender, CollaborativeFilteringRecommender, ContextualBanditRecommender, HybridEnsembleRecommender
from federated_aggregator import FederatedAggregator

class TestMLComponents(unittest.TestCase):
    def setUp(self):
        self.items = [
            {'id': 'item_1', 'title': 'Python Coding', 'category': 'Programming', 'genres': ['Coding', 'Python'], 'description': 'Learn coding', 'type': 'learning'},
            {'id': 'item_2', 'title': 'Deep Learning', 'category': 'AI/ML', 'genres': ['AI/ML', 'Neural'], 'description': 'Deep networks', 'type': 'learning'},
            {'id': 'item_3', 'title': 'Inception Movie', 'category': 'Movies', 'genres': ['Sci-Fi', 'Thriller'], 'description': 'Dreams', 'type': 'entertainment'}
        ]
        
        self.user = {
            'userId': 'user_1',
            'interests': {
                'learning': ['Coding', 'Python'],
                'entertainment': ['Sci-Fi']
            }
        }
        
        self.interactions = [
            {'userId': 'user_1', 'itemId': 'item_1', 'domain': 'learning', 'type': 'view'},
            {'userId': 'user_2', 'itemId': 'item_1', 'domain': 'learning', 'type': 'enrollment'}
        ]
        
        self.context = {
            'temporal': {'timeOfDay': 'morning'},
            'device': {'type': 'mobile'}
        }

    def test_content_recommender(self):
        rec = ContentBasedRecommender()
        rec.fit_transform_items(self.items)
        recommendations = rec.recommend(self.user, top_n=2)
        
        self.assertTrue(len(recommendations) > 0)
        # item_1 should have highest score for user interested in Coding/Python
        self.assertEqual(recommendations[0]['id'], 'item_1')
        self.assertTrue(recommendations[0]['score'] > 0)

    def test_bandit_recommender(self):
        rec = ContextualBanditRecommender()
        # Draw sample
        recommendations = rec.recommend(self.items, self.context, top_n=2)
        self.assertEqual(len(recommendations), 2)
        
        # Test update prior
        rec.update_priors('morning', 'mobile', 'Programming', clicked=True)
        # Prior alpha should now be 2.0
        alpha, beta = rec._get_priors('morning', 'mobile', 'Programming')
        self.assertEqual(alpha, 2.0)
        self.assertEqual(beta, 1.0)

    def test_federated_aggregator(self):
        agg = FederatedAggregator()
        updates = [
            {
                'clientId': 'user_1',
                'sampleSize': 100,
                'weights': {'layer_1': [0.1, 0.2]}
            },
            {
                'clientId': 'user_2',
                'sampleSize': 200,
                'weights': {'layer_1': [0.4, 0.5]}
            }
        ]
        
        # Aggregate with no noise (epsilon=0) for predictable average
        global_weights = agg.aggregate_weights(updates, dp_epsilon=0)
        # Expected: weighted average
        # (100 * 0.1 + 200 * 0.4) / 300 = (10 + 80) / 300 = 90 / 300 = 0.3
        self.assertAlmostEqual(global_weights['layer_1'][0], 0.3, places=5)
        self.assertAlmostEqual(global_weights['layer_1'][1], 0.4, places=5)

    def test_hybrid_recommender(self):
        hybrid = HybridEnsembleRecommender()
        recommendations = hybrid.generate_hybrid_recommendations(
            self.user, self.items, self.interactions, self.context
        )
        self.assertEqual(len(recommendations), len(self.items))
        # Ensure scores exist
        self.assertTrue(recommendations[0]['score'] > 0)

if __name__ == '__main__':
    unittest.main()
