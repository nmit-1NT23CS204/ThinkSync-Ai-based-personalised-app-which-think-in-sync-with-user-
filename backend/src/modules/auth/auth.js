import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import config from '../../config/env.js';
import { User, Profile } from '../../database/models.js';

const router = express.Router();

// Register a new user
router.post('/register', async (req, res, next) => {
  try {
    const { username, email, password, ageGroup, location, timezone, interests } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required' });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      isAnonymous: false
    });

    // Create taste profile
    const profile = await Profile.create({
      userId: user.id,
      ageGroup: ageGroup || '26-35',
      location: location || 'Bengaluru, India',
      timezone: timezone || 'Asia/Kolkata',
      interests: interests || { entertainment: [], learning: [], shopping: [] },
      privacyLevel: 'medium',
      dataSharing: { crossDomain: true, analytics: true, thirdParty: false }
    });

    const token = jwt.sign({ userId: user.id, isAnonymous: false }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn
    });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        isAnonymous: false,
        profile
      }
    });
  } catch (error) {
    next(error);
  }
});

// Login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ where: { email }, include: [Profile] });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.id, isAnonymous: false }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn
    });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        isAnonymous: false,
        profile: user.Profile
      }
    });
  } catch (error) {
    next(error);
  }
});

// Convert Anonymous Session to Permanent Account
router.post('/convert', async (req, res, next) => {
  try {
    const { anonymousUserId, username, email, password } = req.body;

    if (!anonymousUserId || !username || !email || !password) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const anonUser = await User.findByPk(anonymousUserId, { include: [Profile] });
    if (!anonUser || !anonUser.isAnonymous) {
      return res.status(404).json({ error: 'Anonymous user session not found' });
    }

    const emailCheck = await User.findOne({ where: { email } });
    if (emailCheck) {
      return res.status(400).json({ error: 'Email is already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Update the existing user record to register them
    anonUser.username = username;
    anonUser.email = email;
    anonUser.password = hashedPassword;
    anonUser.isAnonymous = false;
    await anonUser.save();

    const token = jwt.sign({ userId: anonUser.id, isAnonymous: false }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn
    });

    res.json({
      message: 'Account converted successfully. All session data preserved!',
      token,
      user: {
        id: anonUser.id,
        username: anonUser.username,
        email: anonUser.email,
        isAnonymous: false,
        profile: anonUser.Profile
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
