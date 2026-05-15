const express = require('express');
const router = express.Router();
const Case = require('../models/Case');
const { protect } = require('../middleware/auth');
const { roleGuard } = require('../middleware/roleGuard');
const upload = require('../config/Multer');

// @route   POST /api/cases
// @desc    Submit a new case report (Health Worker / Admin)
router.post(
  '/',
  protect,
  roleGuard('healthworker', 'worker', 'admin', 'authority'),
  upload.array('files', 5),   // max 5 files
  async (req, res) => {
    try {
      const { disease, description, severity, location, affectedCount } = req.body;

      if (!disease || !description) {
        return res.status(400).json({
          success: false,
          message: 'Disease and description are required'
        });
      }

      // Handle location (if sent as stringified JSON)
      let parsedLocation = location;
      if (typeof location === 'string') {
        try {
          parsedLocation = JSON.parse(location);
        } catch (err) {
          return res.status(400).json({ success: false, message: 'Invalid location format' });
        }
      }

      const files = req.files
        ? req.files.map((file) => ({
            filename: file.originalname,
            path: file.path,
            mimetype: file.mimetype,
          }))
        : [];

      const newCase = await Case.create({
        disease,
        description,
        severity: severity || 'medium',
        location: parsedLocation,
        affectedCount: Number(affectedCount) || 1,
        files,
        submittedBy: req.user._id,
        status: 'pending',
      });

      res.status(201).json({
        success: true,
        message: 'Case reported successfully',
        data: newCase
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Server Error' });
    }
  }
);

// @route   GET /api/cases/public
// @desc    Get public cases data for citizens (limited fields)
router.get('/public', async (req, res) => {
  try {
    const { region, limit = 50 } = req.query;

    const filter = { status: 'reviewed' }; // Only show reviewed cases

    if (region) filter['location.region'] = new RegExp(region, 'i');

    const cases = await Case.find(filter)
      .select('disease severity location affectedCount description createdAt') // Limited fields
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: cases
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   GET /api/cases
// @desc    Get cases (Workers see only their own, Admins see all)
router.get('/', protect, roleGuard('healthworker', 'worker', 'admin', 'authority'), async (req, res) => {
  try {
    const { region, severity, status, page = 1, limit = 15 } = req.query;

    const filter = {};

    // Workers can only see their own submissions
    if (req.user.role === 'healthworker' || req.user.role === 'worker') {
      filter.submittedBy = req.user._id;
    }

    if (region) filter['location.region'] = new RegExp(region, 'i');
    if (severity) filter.severity = severity;
    if (status) filter.status = status;

    const cases = await Case.find(filter)
      .populate('submittedBy', 'name email role')
      .sort({ createdAt: -1 })
      .skip((page - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Case.countDocuments(filter);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: cases,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   GET /api/cases/:id
router.get('/:id', protect, roleGuard('healthworker', 'worker', 'admin', 'authority'), async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id)
      .populate('submittedBy', 'name email role');

    if (!caseData) {
      return res.status(404).json({ success: false, message: 'Case not found' });
    }

    // Optional: Workers can only view their own cases
    if ((req.user.role === 'healthworker' || req.user.role === 'worker') &&
        caseData.submittedBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.json({ success: true, data: caseData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   PATCH /api/cases/:id/status
// @desc    Update case status
router.patch('/:id/status', protect, roleGuard('admin', 'authority'), async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['pending', 'reviewed', 'resolved'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const updated = await Case.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Case not found' });
    }

    res.json({
      success: true,
      message: 'Case status updated',
      data: updated
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;