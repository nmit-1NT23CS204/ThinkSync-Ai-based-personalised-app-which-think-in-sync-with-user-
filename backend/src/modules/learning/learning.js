import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Item, Enrollment, Interaction } from '../../database/models.js';
import getContextSignals from '../../utils/context.js';
import emitter from '../../events/emitter.js';

const router = express.Router();

// Get courses catalog
router.get('/courses', authenticate, async (req, res, next) => {
  try {
    const items = await Item.findAll({ where: { type: 'learning' } });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

// Get single course and track view interaction
router.get('/courses/:id', authenticate, async (req, res, next) => {
  try {
    const item = await Item.findOne({ where: { id: req.params.id, type: 'learning' } });
    if (!item) {
      return res.status(404).json({ error: 'Course not found' });
    }

    const context = getContextSignals(req);

    // Log view interaction
    await Interaction.create({
      userId: req.userId,
      itemId: item.id,
      domain: 'learning',
      type: 'view',
      context
    });

    // Emit event for real-time cross-domain preference learning
    emitter.emit('item_viewed', { userId: req.userId, item });

    // Check if enrolled
    const enrollment = await Enrollment.findOne({ where: { userId: req.userId, courseId: item.id } });

    res.json({
      course: item,
      enrollment: enrollment || null
    });
  } catch (error) {
    next(error);
  }
});

// Enroll in course
router.post('/courses/:id/enroll', authenticate, async (req, res, next) => {
  try {
    const item = await Item.findOne({ where: { id: req.params.id, type: 'learning' } });
    if (!item) {
      return res.status(404).json({ error: 'Course not found' });
    }

    let enrollment = await Enrollment.findOne({ where: { userId: req.userId, courseId: item.id } });
    if (enrollment) {
      return res.status(400).json({ error: 'Already enrolled in this course' });
    }

    enrollment = await Enrollment.create({
      userId: req.userId,
      courseId: item.id,
      progress: 0.0,
      currentLesson: 'Introduction',
      streak: 1,
      lastActive: new Date()
    });

    const context = getContextSignals(req);
    await Interaction.create({
      userId: req.userId,
      itemId: item.id,
      domain: 'learning',
      type: 'enrollment',
      context
    });

    res.status(201).json({
      message: 'Successfully enrolled in course',
      enrollment
    });
  } catch (error) {
    next(error);
  }
});

// Update course progress and streak
router.post('/courses/:id/progress', authenticate, async (req, res, next) => {
  try {
    const { progress, currentLesson } = req.body;
    if (progress === undefined || progress < 0 || progress > 1) {
      return res.status(400).json({ error: 'Progress must be a decimal value between 0.0 and 1.0' });
    }

    const enrollment = await Enrollment.findOne({ where: { userId: req.userId, courseId: req.params.id } });
    if (!enrollment) {
      return res.status(404).json({ error: 'You are not enrolled in this course' });
    }

    // Evaluate streak update: if last active is yesterday, increment streak.
    const lastActiveDate = new Date(enrollment.lastActive);
    const today = new Date();

    const diffTime = Math.abs(today - lastActiveDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      enrollment.streak += 1;
    } else if (diffDays > 1) {
      enrollment.streak = 1;
    }

    enrollment.progress = progress;
    if (currentLesson) enrollment.currentLesson = currentLesson;
    enrollment.lastActive = today;
    await enrollment.save();

    const context = getContextSignals(req);
    await Interaction.create({
      userId: req.userId,
      itemId: req.params.id,
      domain: 'learning',
      type: 'watch_progress',
      value: { progress, lesson: currentLesson },
      context
    });

    res.json({
      message: 'Progress updated successfully',
      enrollment
    });
  } catch (error) {
    next(error);
  }
});

// Skill Gap Analysis
router.get('/skill-gap', authenticate, async (req, res, next) => {
  try {
    const enrollments = await Enrollment.findAll({ where: { userId: req.userId } });

    const masteredSkills = [];
    const inProgressSkills = [];

    for (const enroll of enrollments) {
      const course = await Item.findByPk(enroll.courseId);
      if (!course) continue;

      const skillName = course.category;
      if (enroll.progress >= 0.9) {
        masteredSkills.push(skillName);
      } else {
        inProgressSkills.push(skillName);
      }
    }

    const targetProfile = 'AI/ML Engineer';
    const industryRequirements = ['Programming', 'Programming/Data Science', 'AI/ML', 'Cybersecurity'];

    const missingSkills = industryRequirements.filter(
      skill => !masteredSkills.includes(skill) && !inProgressSkills.includes(skill)
    );

    const recommendations = await Item.findAll({
      where: { type: 'learning', category: missingSkills },
      limit: 3
    });

    res.json({
      targetProfile,
      masteredSkills,
      inProgressSkills,
      missingSkills,
      jobReadinessScore: Math.round((masteredSkills.length / industryRequirements.length) * 100),
      recommendedCourses: recommendations
    });
  } catch (error) {
    next(error);
  }
});

// Adaptive Practice Quiz
router.get('/courses/:id/practice', authenticate, async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findOne({ where: { userId: req.userId, courseId: req.params.id } });
    const userProgress = enrollment ? enrollment.progress : 0.2;

    let difficulty = 'easy';
    if (userProgress > 0.4 && userProgress <= 0.7) {
      difficulty = 'medium';
    } else if (userProgress > 0.7) {
      difficulty = 'hard';
    }

    const mockQuizzes = {
      easy: [
        { q: 'What is a variable in Python?', options: ['A storage box', 'A loop', 'A function'], answer: 'A storage box' },
        { q: 'Which data type is used for text in Python?', options: ['int', 'str', 'float'], answer: 'str' }
      ],
      medium: [
        { q: 'What does Pandas stand for?', options: ['Panel Data', 'Python Animals', 'Data Panel'], answer: 'Panel Data' },
        { q: 'Which method drops columns in a DataFrame?', options: ['.drop()', '.remove()', '.delete()'], answer: '.drop()' }
      ],
      hard: [
        { q: 'What is the purpose of activation functions in Neural Networks?', options: ['Introduce non-linearity', 'Normalize inputs', 'Reduce speed'], answer: 'Introduce non-linearity' },
        { q: 'What is the vanishing gradient problem associated with?', options: ['Deep Networks', 'Linear Regression', 'SVMs'], answer: 'Deep Networks' }
      ]
    };

    res.json({
      difficulty,
      questions: mockQuizzes[difficulty]
    });
  } catch (error) {
    next(error);
  }
});

export default router;
