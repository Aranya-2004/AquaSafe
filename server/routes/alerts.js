
const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const Subscription = require('../models/Subscription');
const { protect } = require('../middleware/auth');
const { roleGuard } = require('../middleware/roleGuard');

// @route   POST /api/alerts
// @desc    Create a new alert
router.post('/', protect, roleGuard('authority', 'admin'), async (req, res) => {
  try {
    const { title, body, type, severity, region, disease } = req.body;

    if (!title || !body || !region) {
      return res.status(400).json({
        success: false,
        message: 'Title, body and region are required'
      });
    }

    const alert = await Alert.create({
      title,
      body,
      type: type || 'general',
      severity: severity || 'medium',
      region,
      disease: disease || null,
      createdBy: req.user._id,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: 'Alert created successfully',
      data: alert
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   GET /api/alerts
// @desc    Get all active alerts
router.get('/', async (req, res) => {
  try {
    const { region, type, severity, limit = 20 } = req.query;

    const filter = { isActive: true };

    if (region) filter.region = new RegExp(region, 'i');
    if (type) filter.type = type;
    if (severity) filter.severity = severity;

    const alerts = await Alert.find(filter)
      .populate('createdBy', 'name role')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: alerts
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   GET /api/alerts/:id
router.get('/:id', async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id)
      .populate('createdBy', 'name role');

    if (!alert) {
      return res.status(404).json({ success: false, message: 'Alert not found' });
    }

    res.json({ success: true, data: alert });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   PATCH /api/alerts/:id/deactivate
router.patch('/:id/deactivate', protect, roleGuard('authority', 'admin'), async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ success: false, message: 'Alert not found' });
    }

    res.json({ success: true, message: 'Alert deactivated successfully', data: alert });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   POST /api/alerts/subscribe
router.post('/subscribe', async (req, res) => {
  try {
    const { email, region } = req.body;

    if (!email || !region) {
      return res.status(400).json({
        success: false,
        message: 'Email and region are required'
      });
    }

    const subscription = await Subscription.findOneAndUpdate(
      { email: email.toLowerCase(), region },
      { email: email.toLowerCase(), region },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      message: `Successfully subscribed to ${region} alerts`,
      data: subscription
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;