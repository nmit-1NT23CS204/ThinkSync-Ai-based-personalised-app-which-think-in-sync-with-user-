import app from '../app.js';
import pool from '../config/postgress.js';
import { User, Profile, Item, Interaction } from '../database/models.js';
import { query } from '../config/postgress.js';

// Simple lightweight assertion runner
async function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
  console.log(`  ✓ PASS: ${message}`);
}

async function runTests() {
  console.log('=================================================');
  console.log('  Running PersonalizeHub Integration Test Suite  ');
  console.log('=================================================');

  try {
    // 1. Verify DB connection and check seeded items
    await pool.query('SELECT 1');
    const itemcnt = (await query('SELECT COUNT(*) FROM items')).rows[0].count;
    await assert(parseInt(itemcnt) > 0, `Database has ${itemcnt} seeded items.`);

    // 2. Mock Server Instance
    const PORT = 5001;
    const server = app.listen(PORT, async () => {
      console.log(`Test server active on port ${PORT}`);
      try {
        const baseUrl = `http://localhost:${PORT}/api`;

        // Test 1: Register User
        const registerRes = await fetch(`${baseUrl}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'test_alex',
            email: 'test_alex@example.com',
            password: 'mypassword',
            ageGroup: '18-25',
            location: 'Bengaluru, India',
            interests: { entertainment: ['Sci-Fi'], learning: ['AI/ML'], shopping: ['Electronics'] }
          })
        });

        await assert(registerRes.status === 201, 'Registration returns 201 Created');
        const registerData = await registerRes.json();
        const token = registerData.token;
        const testUserId = registerData.user.id;
        await assert(token !== undefined, 'Registration returns JWT token');

        // Test 2: User Login
        const loginRes = await fetch(`${baseUrl}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'test_alex@example.com',
            password: 'mypassword'
          })
        });
        await assert(loginRes.status === 200, 'Login returns 200 OK');
        const loginData = await loginRes.json();
        await assert(loginData.token !== undefined, 'Login returns valid token');

        // Test 3: Guest / Anonymous Session Generation
        const guestRes = await fetch(`${baseUrl}/recommendations?domain=entertainment`, {
          method: 'GET',
          headers: { 'x-device-type': 'mobile' }
        });
        await assert(guestRes.status === 200, 'Anonymous guest gets recommendations');
        const guestSessionId = guestRes.headers.get('x-session-id');
        await assert(guestSessionId !== null, 'Anonymous request sets x-session-id header');
        const guestData = await guestRes.json();
        await assert(guestData.recommendations.length > 0, 'Guest receives fallback recommendations');

        // Test 4: Authenticated Recommendations & Privacy Budget
        const recRes = await fetch(`${baseUrl}/recommendations?domain=entertainment`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'x-time-of-day': 'evening'
          }
        });
        await assert(recRes.status === 200, 'Authenticated recommendations returned');
        const remainingBudget = recRes.headers.get('X-Privacy-Budget-Remaining');
        await assert(remainingBudget !== null, 'Privacy budget header was injected');
        console.log(`  Remaining Epsilon Budget: ${remainingBudget}`);

        // Test 5: Detailed view & interaction logging
        const viewRes = await fetch(`${baseUrl}/entertainment/catalog/movie_inception`, {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        await assert(viewRes.status === 200, 'Fetched details for movie_inception');

        // Assert interaction log created
        const viewInteraction = await Interaction.findOne({
          where: { userId: testUserId, itemId: 'movie_inception', type: 'view' }
        });
        await assert(viewInteraction !== null, 'View interaction logged correctly in DB');

        // Test 6: A/B Testing split allocation
        const expRes = await fetch(`${baseUrl}/analytics/experiment/exp_recommendation_algorithm`, {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        await assert(expRes.status === 200, 'A/B test details fetched');
        const expData = await expRes.json();
        await assert(expData.variant !== undefined, `Assigned variant: ${expData.variant}`);

        // Test 7: GDPR Erasure
        const eraseRes = await fetch(`${baseUrl}/privacy/erasure`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        await assert(eraseRes.status === 200, 'Erase request processed');
        const countAfterErase = await Interaction.count({ where: { userId: testUserId } });
        await assert(countAfterErase === 0, 'GDPR Erasure deleted all user interactions from DB');

        // Clean up test entries using raw SQL DELETE (cascade handles profile)
        await query('DELETE FROM users WHERE id = $1', [testUserId]);
        const guestUser = await User.findOne({ where: { username: `anon_${guestSessionId}` } });
        if (guestUser) {
          await query('DELETE FROM users WHERE id = $1', [guestUser.id]);
        }

        console.log('=================================================');
        console.log('  All Integration Tests Completed Successfully!  ');
        console.log('=================================================');
        server.close();
        await pool.end();
        process.exit(0);
      } catch (err) {
        console.error('Test execution error:', err);
        server.close();
        process.exit(1);
      }
    });
  } catch (error) {
    console.error('Fatal test bootstrap error:', error);
    process.exit(1);
  }
}

runTests();
