import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Profile } from '../../database/models.js';

const router = express.Router();

// Get current user profile details
router.get('/me', authenticate, async (req, res, next) => {
  try {
    res.json({
      id: req.user.id,
      username: req.user.username,
      email: req.user.email,
      isAnonymous: req.user.isAnonymous,
      profile: req.user.Profile
    });
  } catch (error) {
    next(error);
  }
});

// Update profile and interests map
router.put('/profile', authenticate, async (req, res, next) => {
  try {
    const {
      ageGroup,
      location,
      language,
      timezone,
      timePreferences,
      devicePreferences,
      interactionStyle,
      interests,
      privacyLevel,
      dataSharing
    } = req.body;

    const profile = await Profile.findOne({ where: { userId: req.userId } });
    if (!profile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Update fields if provided
    if (ageGroup !== undefined) profile.ageGroup = ageGroup;
    if (location !== undefined) profile.location = location;
    if (language !== undefined) profile.language = language;
    if (timezone !== undefined) profile.timezone = timezone;
    if (timePreferences !== undefined) profile.timePreferences = timePreferences;
    if (devicePreferences !== undefined) profile.devicePreferences = devicePreferences;
    if (interactionStyle !== undefined) profile.interactionStyle = interactionStyle;
    if (interests !== undefined) profile.interests = interests;
    if (privacyLevel !== undefined) profile.privacyLevel = privacyLevel;
    if (dataSharing !== undefined) profile.dataSharing = dataSharing;

    await profile.save();

    res.json({
      message: 'Profile updated successfully',
      profile
    });
  } catch (error) {
    next(error);
  }
});

export default router;
