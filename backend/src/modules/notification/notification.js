import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Notification } from '../../database/models.js';

const router = express.Router();

// List notifications
router.get('/', authenticate, async (req, res, next) => {
  try {
    const notifications = await Notification.findAll({
      where: { userId: req.userId },
      order: [['createdAt', 'DESC']]
    });
    res.json(notifications);
  } catch (error) {
    next(error);
  }
});

// Mark notification as read
router.post('/:id/read', authenticate, async (req, res, next) => {
  try {
    const notification = await Notification.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    notification.isRead = true;
    await notification.save();

    res.json({
      message: 'Notification marked as read',
      notification
    });
  } catch (error) {
    next(error);
  }
});

// Mock notification trigger (for demo)
router.post('/trigger-mock', authenticate, async (req, res, next) => {
  try {
    const { title, message, type } = req.body;
    const notification = await Notification.create({
      userId: req.userId,
      title: title || '💡 Study Reminder',
      message: message || 'You are on a 5-day learning streak! Keep up the momentum.',
      type: type || 'streak'
    });

    res.status(201).json(notification);
  } catch (error) {
    next(error);
  }
});

export default router;
