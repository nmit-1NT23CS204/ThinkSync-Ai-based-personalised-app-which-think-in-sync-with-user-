import { EventEmitter } from 'events';
import { Profile, Notification } from '../database/models.js';

const emitter = new EventEmitter();

// Listen for entertainment watch events
emitter.on('item_viewed', async ({ userId, item }) => {
  try {
    console.log(`[Event Engine] User ${userId} viewed item ${item.title} (${item.type})`);
    
    // Update Profile taste map dynamically (Cross-domain alignment)
    const profile = await Profile.findOne({ where: { userId } });
    if (!profile) return;

    const currentInterests = { ...profile.interests };
    const genres = item.genres || [];
    
    // Push genres to specific interest domain
    const domain = item.type; // "entertainment", "learning", "shopping"
    if (!currentInterests[domain]) currentInterests[domain] = [];

    // Simple adaptive profile update: append unique genres/categories user is exploring
    let updated = false;
    for (const genre of genres) {
      if (!currentInterests[domain].includes(genre)) {
        currentInterests[domain].push(genre);
        updated = true;
      }
    }

    if (updated) {
      profile.interests = currentInterests;
      // Increment overall engagement slightly
      const engagement = { ...profile.engagementLevel };
      engagement.overall = Math.min(1.0, (engagement.overall || 0.5) + 0.02);
      if (engagement.byDomain && engagement.byDomain[domain] !== undefined) {
        engagement.byDomain[domain] = Math.min(1.0, engagement.byDomain[domain] + 0.05);
      }
      profile.engagementLevel = engagement;
      await profile.save();
      console.log(`[Event Engine] Dynamically updated interests map for user ${userId}`);
    }

    // Cross-domain trigger rules:
    // Rule 1: User watches a technology documentary -> suggest privacy courses
    if (item.id === 'movie_social_dilemma') {
      await Notification.create({
        userId,
        title: '🔒 Deep Dive into Security',
        message: 'Since you watched The Social Dilemma, we recommend taking the "Digital Privacy & Security" course on your learning tab!',
        type: 'course_rec'
      });
    }

    // Rule 2: User completes or explores Python course -> suggest Python books
    if (item.id === 'course_python_beginners') {
      await Notification.create({
        userId,
        title: '🐍 Continue with Coding Literature',
        message: 'Since you are learning Python, check out the "Python Programming Book" available in our shop!',
        type: 'price_drop'
      });
    }
  } catch (error) {
    console.error('Error handling item_viewed event:', error);
  }
});

export default emitter;
