import { Enrollment } from '../database/models.js';
import { query } from '../config/postgress.js';

class JobScheduler {
  init() {
    console.log('[Scheduler] Background jobs initializing...');

    // Privacy budget keys in Redis auto-expire at midnight — no cleanup job needed.

    // Check and decay learning streaks every 12 hours
    setInterval(async () => {
      await this.checkStreakDecays();
    }, 1000 * 60 * 60 * 12); // 12 hours
  }

  async checkStreakDecays() {
    try {
      const twoDaysAgo = new Date();
      twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

      // Reset streak to 0 for enrollments with no activity in over 48 hours
      const result = await query(
        `UPDATE enrollments
         SET streak = 0
         WHERE last_active < $1 AND streak > 0`,
        [twoDaysAgo]
      );

      if (result.rowCount > 0) {
        console.log(`[Scheduler] Reset learning streaks to 0 for ${result.rowCount} inactive enrollments.`);
      }
    } catch (error) {
      console.error('[Scheduler] Error running streak decay sweep:', error);
    }
  }
}

export default new JobScheduler();
