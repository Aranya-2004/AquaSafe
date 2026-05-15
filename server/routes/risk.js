const express = require("express");

const router = express.Router();

const Case = require("../models/Case");


// @route   GET /api/risk
// @desc    Risk Dashboard Data

router.get("/", async (req, res) => {

  try {

    // FETCH CASES FROM DATABASE
    const cases =
      await Case.find().limit(10000);

    console.log(
      "TOTAL CASES:",
      cases.length
    );



    // ==============================
    // IF DATABASE EMPTY
    // USE DEMO DATA
    // ==============================

    if (!cases || cases.length === 0) {

      const riskData = [

        {
          region: "Kolkata",
          riskScore: 3,
          totalCases: 150,
          totalAffected: 1200,
          diseases: [
            "Cholera",
            "Typhoid",
          ],
        },

        {
          region: "Howrah",
          riskScore: 2,
          totalCases: 90,
          totalAffected: 700,
          diseases: [
            "Diarrhea",
          ],
        },

        {
          region: "Hooghly",
          riskScore: 1,
          totalCases: 40,
          totalAffected: 250,
          diseases: [
            "Food Poisoning",
          ],
        },

      ];



      return res.json({

        success: true,

        riskData,

        aiInsights: [

          "High contamination risk in Kolkata",

          "Howrah showing outbreak trend",

        ],

        riskGraph: riskData.map((r) => ({

          label: r.region,

          value: r.totalCases,

        })),

      });
    }



    // ==============================
    // REAL DATABASE PROCESSING
    // ==============================

    const regionMap = {};



    cases.forEach((item) => {

      const region =

        item.location?.region ||

        item.region ||

        item.district ||

        item.state ||

        item.city ||

        item.location ||

        "Unknown Region";



      // CREATE REGION OBJECT
      if (!regionMap[region]) {

        regionMap[region] = {

          region,

          totalCases: 0,

          totalAffected: 0,

          totalSeverity: 0,

          count: 0,

          diseases: [],

        };
      }



      // TOTAL CASES
      regionMap[region].totalCases += 1;



      // TOTAL AFFECTED
      regionMap[region].totalAffected +=

        Number(

          item.affectedCount ||

          item.affected ||

          item.population ||

          0
        );



      // SEVERITY SCORE
      let severityScore = 1;

      const severity =
        String(
          item.severity || ""
        ).toLowerCase();



      if (severity === "critical") {

        severityScore = 4;

      }

      else if (severity === "high") {

        severityScore = 3;

      }

      else if (severity === "medium") {

        severityScore = 2;

      }



      regionMap[region]
        .totalSeverity += severityScore;

      regionMap[region]
        .count += 1;



      // DISEASES
      const disease =

        item.disease ||

        item.diseaseName ||

        item.type ||

        "Unknown Disease";



      if (

        !regionMap[region]
          .diseases.includes(
            disease
          )

      ) {

        regionMap[region]
          .diseases.push(
            disease
          );
      }

    });




    // ==============================
    // BUILD FINAL DATA
    // ==============================

    const riskData =

      Object.values(regionMap)
        .map((r) => {

          const riskScore =

            r.count > 0

              ? Number(

                  (
                    r.totalSeverity /
                    r.count
                  ).toFixed(1)

                )

              : 1;



          return {

            region:
              r.region,

            riskScore,

            totalCases:
              r.totalCases,

            totalAffected:
              r.totalAffected,

            diseases:
              r.diseases,

          };

        });




    // ==============================
    // AI INSIGHTS
    // ==============================

    const aiInsights = [];



    riskData.forEach((r) => {

      if (r.riskScore >= 3) {

        aiInsights.push(

          `High contamination risk in ${r.region}`

        );
      }



      if (r.totalCases > 20) {

        aiInsights.push(

          `${r.region} showing outbreak trend`

        );
      }

    });




    // ==============================
    // GRAPH DATA
    // ==============================

    const riskGraph =

      riskData.map((r) => ({

        label: r.region,

        value: r.totalCases,

      }));




    // ==============================
    // FINAL RESPONSE
    // ==============================

    res.json({

      success: true,

      riskData,

      aiInsights,

      riskGraph,

    });

  }

  catch (error) {

    console.error(
      "Risk Dashboard Error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to fetch dashboard data",

    });
  }

});

module.exports = router;