const express = require('express');

const router = express.Router();

const Report = require('../models/Report');


// GET ALL REPORTS
router.get('/', async (req, res) => {

  try {

    let reports = await Report.find().sort({
      createdAt: -1,
    });

    // AUTO FALLBACK DATA
    if (reports.length === 0) {

      const demoReports = [

        {
          title: "Weekly Risk Report",
          details:
            "Water contamination increased in Ward 12.",
          status: "New",
          predictedCases: 150,
          actualCases: 130,
          week: "Wk 1",
        },

        {
          title: "Monthly Cholera Report",
          details:
            "Cholera cases reduced significantly.",
          status: "Archived",
          predictedCases: 120,
          actualCases: 100,
          week: "Wk 2",
        },

        {
          title: "Dengue Spread Analysis",
          details:
            "Mosquito breeding detected near canals.",
          status: "New",
          predictedCases: 110,
          actualCases: 90,
          week: "Wk 3",
        },

      ];

      // INSERT INTO DATABASE
      reports = await Report.insertMany(
        demoReports
      );
    }

    // GRAPH DATA
    const graphData = reports.map((report) => ({

      week: report.week,

      predicted:
        report.predictedCases,

      actual:
        report.actualCases,

    }));

    res.json({

      success: true,

      reports,

      graphData,

    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      message: 'Server Error',

    });

  }
});


// CREATE REPORT
router.post('/', async (req, res) => {

  try {

    const {

      title,

      details,

      status,

      predictedCases,

      actualCases,

      week,

    } = req.body;

    const report = await Report.create({

      title,

      details,

      status,

      predictedCases,

      actualCases,

      week,

    });

    res.status(201).json({

      success: true,

      report,

    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      message:
        'Failed to create report',

    });

  }
});

module.exports = router;