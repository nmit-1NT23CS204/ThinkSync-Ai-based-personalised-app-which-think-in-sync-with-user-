import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ContentBasedRecommender:
    def __init__(self):
        self.vectorizer = TfidfVectorizer()
        
    def fit_transform_items(self, items):
        """
        items is a list of dicts: [{'id': 'movie_1', 'genres': ['Sci-Fi', 'Thriller'], 'description': '...'}]
        """
        if not items:
            return []
        
        # Combine title, category, genres and description into a single metadata soup
        metadata_soups = []
        for item in items:
            genres_str = ' '.join(item.get('genres', []))
            soup = f"{item.get('title', '')} {item.get('category', '')} {genres_str} {item.get('description', '')}"
            metadata_soups.append(soup)
            
        self.tfidf_matrix = self.vectorizer.fit_transform(metadata_soups)
        self.item_ids = [item['id'] for item in items]
        self.items_map = {item['id']: item for item in items}
        logger.info(f"Fitted TF-IDF matrix for {len(items)} items")

    def recommend(self, user_profile, top_n=5):
        """
        user_profile: {'userId': '...', 'interests': {'entertainment': ['Sci-Fi'], ...}}
        """
        if not hasattr(self, 'tfidf_matrix') or len(self.item_ids) == 0:
            return []
            
        # Build user preference vector by combining their interests text
        user_interests = []
        for domain, list_interests in user_profile.get('interests', {}).items():
            if isinstance(list_interests, list):
                user_interests.extend(list_interests)
                
        user_interest_str = ' '.join(user_interests)
        if not user_interest_str.strip():
            user_interest_str = "general"
            
        user_vector = self.vectorizer.transform([user_interest_str])
        
        # Compute cosine similarities between user profile and all items
        similarities = cosine_similarity(user_vector, self.tfidf_matrix).flatten()
        
        # Sort items by similarity score
        ranked_indices = np.argsort(similarities)[::-1]
        
        recommendations = []
        for idx in ranked_indices[:top_n]:
            item_id = self.item_ids[idx]
            recommendations.append({
                'id': item_id,
                'score': float(similarities[idx]),
                'explanation': f"Matches your interest in {', '.join(user_profile.get('interests', {}).get(self.items_map[item_id]['type'], []))}"
            })
            
        return recommendations


class CollaborativeFilteringRecommender:
    def recommend(self, user_id, all_users_interactions, all_items, top_n=5):
        """
        A simulated collaborative filtering recommender.
        Computes user similarity based on common item interactions.
        """
        # Create user-item interaction matrix
        users = list(set([inter['userId'] for inter in all_users_interactions]))
        items = [item['id'] for item in all_items]
        
        if not users or not items or user_id not in users:
            # Fallback to simple popular items
            return [{'id': item['id'], 'score': 0.5, 'explanation': "Popular among other users"} for item in all_items[:top_n]]
            
        user_idx = users.index(user_id)
        
        # Matrix size: U x I
        interaction_matrix = np.zeros((len(users), len(items)))
        for inter in all_users_interactions:
            u_id = inter['userId']
            i_id = inter['itemId']
            if u_id in users and i_id in items:
                u_idx = users.index(u_id)
                i_idx = items.index(i_id)
                # Weighted score by interaction type
                weight = 1.0
                if inter['type'] == 'purchase' or inter['type'] == 'enrollment':
                    weight = 3.0
                elif inter['type'] == 'rate':
                    weight = float(inter.get('value', 4)) / 5.0 * 2.0
                elif inter['type'] == 'view':
                    weight = 0.5
                interaction_matrix[u_idx, i_idx] = weight

        # Compute cosine similarity between users
        user_similarities = cosine_similarity(interaction_matrix)
        
        # Get target user's similarity with all others
        target_similarities = user_similarities[user_idx]
        
        # Predict scores for items the user hasn't interacted with yet
        target_user_interactions = interaction_matrix[user_idx]
        predicted_scores = np.zeros(len(items))
        
        for i_idx in range(len(items)):
            if target_user_interactions[i_idx] == 0: # Only recommend new items
                # Weighted sum of other users' interactions
                sim_sum = 0
                weighted_score_sum = 0
                for other_idx in range(len(users)):
                    if other_idx != user_idx and target_similarities[other_idx] > 0:
                        sim_sum += target_similarities[other_idx]
                        weighted_score_sum += target_similarities[other_idx] * interaction_matrix[other_idx, i_idx]
                if sim_sum > 0:
                    predicted_scores[i_idx] = weighted_score_sum / sim_sum

        # Rank items
        ranked_indices = np.argsort(predicted_scores)[::-1]
        
        recommendations = []
        for idx in ranked_indices[:top_n]:
            if predicted_scores[idx] > 0:
                recommendations.append({
                    'id': items[idx],
                    'score': float(predicted_scores[idx]),
                    'explanation': "People with similar tastes also enjoyed this"
                })
                
        # Fill with popular items if recommendations are empty
        if not recommendations:
            for item in all_items[:top_n]:
                recommendations.append({
                    'id': item['id'],
                    'score': 0.3,
                    'explanation': "Trending item"
                })
                
        return recommendations


class ContextualBanditRecommender:
    """
    Thompson Sampling Contextual Bandit.
    Tracks Beta distribution parameters (alpha, beta) for (context, category) pairs.
    """
    def __init__(self):
        # Key: (time_of_day, device_type, category), Value: [alpha (successes), beta (failures)]
        # Defaults to [1.0, 1.0] (flat prior)
        self.priors = {}
        
    def _get_priors(self, time_of_day, device_type, category):
        key = (time_of_day, device_type, category)
        if key not in self.priors:
            self.priors[key] = [1.0, 1.0] # alpha, beta
        return self.priors[key]

    def update_priors(self, time_of_day, device_type, category, clicked):
        prior = self._get_priors(time_of_day, device_type, category)
        if clicked:
            prior[0] += 1.0 # Success
        else:
            prior[1] += 1.0 # Failure
        logger.info(f"Updated priors for {time_of_day}-{device_type}-{category} to alpha={prior[0]}, beta={prior[1]}")

    def recommend(self, items, context, top_n=5):
        """
        context: {'temporal': {'timeOfDay': 'evening'}, 'device': {'type': 'mobile'}}
        """
        time_of_day = context.get('temporal', {}).get('timeOfDay', 'evening')
        device_type = context.get('device', {}).get('type', 'mobile')
        
        scores = []
        for item in items:
            category = item.get('category', 'General')
            # Fetch beta priors
            alpha, beta_param = self._get_priors(time_of_day, device_type, category)
            # Draw sample from Beta distribution
            sample_score = np.random.beta(alpha, beta_param)
            scores.append(sample_score)
            
        ranked_indices = np.argsort(scores)[::-1]
        
        recommendations = []
        for idx in ranked_indices[:top_n]:
            item = items[idx]
            recommendations.append({
                'id': item['id'],
                'score': float(scores[idx]),
                'explanation': f"Highly relevant for your {time_of_day} session on {device_type}"
            })
            
        return recommendations


class HybridEnsembleRecommender:
    def __init__(self):
        self.content_recommender = ContentBasedRecommender()
        self.collaborative_recommender = CollaborativeFilteringRecommender()
        self.bandit_recommender = ContextualBanditRecommender()
        
    def generate_hybrid_recommendations(self, target_user, all_items, all_interactions, context, weights=None):
        """
        Combines scores from all recommenders:
        - content_weight (30%)
        - collaborative_weight (40%)
        - bandit_weight (30%)
        """
        if weights is None:
            weights = {
                'content': 0.3,
                'collaborative': 0.4,
                'bandit': 0.3
            }
            
        # Fit content recommender with current items
        self.content_recommender.fit_transform_items(all_items)
        
        # Get individual scores
        content_recs = {r['id']: r for r in self.content_recommender.recommend(target_user, len(all_items))}
        
        collaborative_recs = {
            r['id']: r for r in self.collaborative_recommender.recommend(
                target_user['userId'], all_interactions, all_items, len(all_items)
            )
        }
        
        bandit_recs = {r['id']: r for r in self.bandit_recommender.recommend(all_items, context, len(all_items))}
        
        # Combine scores
        combined_scores = {}
        for item in all_items:
            item_id = item['id']
            
            c_score = content_recs.get(item_id, {}).get('score', 0.0)
            cf_score = collaborative_recs.get(item_id, {}).get('score', 0.0)
            b_score = bandit_recs.get(item_id, {}).get('score', 0.0)
            
            final_score = (
                weights['content'] * c_score +
                weights['collaborative'] * cf_score +
                weights['bandit'] * b_score
            )
            
            # Select explanations based on dominant score component
            explanations = []
            if c_score > 0.4:
                explanations.append(content_recs[item_id]['explanation'])
            if cf_score > 0.4:
                explanations.append(collaborative_recs[item_id]['explanation'])
            if b_score > 0.5:
                explanations.append(bandit_recs[item_id]['explanation'])
                
            primary_explanation = explanations[0] if explanations else f"Recommended for you in {item.get('category')}"
            
            combined_scores[item_id] = {
                'id': item_id,
                'score': float(final_score),
                'scores': {
                    'content': float(c_score),
                    'collaborative': float(cf_score),
                    'bandit': float(b_score)
                },
                'explanation': primary_explanation
            }
            
        # Sort recommendations
        sorted_recs = sorted(combined_scores.values(), key=lambda x: x['score'], reverse=True)
        return sorted_recs
