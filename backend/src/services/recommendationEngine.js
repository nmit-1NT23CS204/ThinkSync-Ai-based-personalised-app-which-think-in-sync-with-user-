import { Item } from '../database/models.js';

class RecommendationEngine {
  /**
   * Node.js fallback recommendations using raw pg queries
   */
  async getLocalRecommendations(user, domain, context, limit = 5) {
    try {
      const interests = user.Profile?.interests?.[domain] || [];
      const timeOfDay = context?.temporal?.timeOfDay || 'evening';

      const items = await Item.findAll({ where: { type: domain } });
      if (!items.length) return [];

      const recommendations = [];

      for (const item of items) {
        let score = 0.1;
        let explanation = 'Trending item';

        // 1. Content overlap matching
        const itemGenres = item.genres || [];
        const overlap = itemGenres.filter(g => interests.includes(g));
        if (overlap.length > 0) {
          score += 0.4 + (overlap.length * 0.1);
          explanation = `Matches your interest in ${overlap.join(', ')}`;
        }

        // 2. Context adjustment heuristics
        if (domain === 'entertainment' && timeOfDay === 'evening') {
          score += 0.2;
          if (explanation === 'Trending item') explanation = 'Perfect for relaxing in the evening';
        } else if (domain === 'learning' && timeOfDay === 'morning') {
          score += 0.2;
          if (explanation === 'Trending item') explanation = 'Start your morning with learning';
        }

        recommendations.push({
          id: item.id,
          title: item.title,
          type: item.type,
          category: item.category,
          description: item.description,
          imageUrl: item.imageUrl,
          price: item.price,
          metadata: item.metadata,
          score,
          explanation
        });
      }

      recommendations.sort((a, b) => b.score - a.score);
      return recommendations.slice(0, limit);
    } catch (error) {
      console.error('Error generating local recommendations:', error);
      return [];
    }
  }

  /**
   * Safe random recommendations for differential privacy mode
   */
  async getPrivateRecommendations(domain, limit = 5) {
    const items = await Item.findAll({ where: { type: domain } });
    const shuffled = [...items].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, limit).map(item => ({
      id: item.id,
      title: item.title,
      type: item.type,
      category: item.category,
      description: item.description,
      imageUrl: item.imageUrl,
      price: item.price,
      metadata: item.metadata,
      score: 0.5,
      explanation: 'Generalized recommendation (High Privacy Mode)'
    }));
  }
}

export default new RecommendationEngine();
export { RecommendationEngine };
