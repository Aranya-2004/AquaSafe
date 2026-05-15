// server/scripts/seedFromKaggle.js

const path = require("path");

// LOAD ENV
require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});

console.log("MONGO URI:", process.env.MONGO_URI);

// IMPORTS
const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");

const Case = require("../models/Case");
const User = require("../models/User");

// CSV FILE PATH
const CSV_PATH = path.join(
  __dirname,
  "../data/waterborne_disease_dataset.csv"
);

// SAFE NUMBER
const safeNumber = (
  val,
  defaultVal = 0
) => {

  if (
    val === undefined ||
    val === null ||
    val === ""
  ) {
    return defaultVal;
  }

  const num = Number(val);

  return isNaN(num)
    ? defaultVal
    : num;
};

// ERROR HANDLERS
process.on(
  "unhandledRejection",
  (err) => {
    console.error(
      "UNHANDLED REJECTION:",
      err
    );
  }
);

process.on(
  "uncaughtException",
  (err) => {
    console.error(
      "UNCAUGHT EXCEPTION:",
      err
    );
  }
);

// SEVERITY
const mapSeverity = (n) => {

  if (n > 300)
    return "critical";

  if (n > 150)
    return "high";

  if (n > 50)
    return "medium";

  return "low";
};

// CONFIG
const BATCH_SIZE = 500;
const MAX_RECORDS = 10000;
const SAMPLING_RATE = 0.02;

const seed = async () => {

  try {

    // CONNECT DB
    await mongoose.connect(
      process.env.MONGO_URI ||
      "mongodb://127.0.0.1:27017/aquasafe"
    );

    console.log(
      "MongoDB Connected"
    );

    // CHECK CSV
    if (
      !fs.existsSync(CSV_PATH)
    ) {

      console.log(
        "CSV FILE NOT FOUND"
      );

      process.exit(1);
    }

    console.log("CSV FOUND");

    // DELETE OLD DATA
    await Case.deleteMany({});

    console.log(
      "Old cases deleted"
    );

    // FIND OR CREATE USER
    let seedUser =
      await User.findOne({
        email:
          "seed@aquasafe.com",
      });

    if (!seedUser) {

      seedUser =
        await User.create({

          name:
            "Seed System",

          email:
            "seed@aquasafe.com",

          password:
            "SeedPass@123",

          role:
            "healthworker",
        });

      console.log(
        "Seed user created"
      );
    }

    let batch = [];

    let totalInserted = 0;

    const stream =
      fs.createReadStream(CSV_PATH)
        .pipe(csv());

    stream.on(
      "data",

      async (row) => {

        stream.pause();

        try {

          // LIMIT RECORDS
          if (
            totalInserted >=
            MAX_RECORDS
          ) {

            console.log(
              `DONE. Total Inserted: ${totalInserted}`
            );

            process.exit(0);
          }

          // RANDOM SAMPLING
          if (
            Math.random() >
            SAMPLING_RATE
          ) {

            stream.resume();

            return;
          }

          // SKIP INVALID
          if (
            !row.state ||
            !row.district
          ) {

            stream.resume();

            return;
          }

          const disease =
            row.disease ||
            row.Disease ||
            "Unknown";

          const affected =
            Math.floor(
              Math.random() * 500
            ) + 1;

          // CASE OBJECT
          const caseData = {

            disease,

            description:
              `${disease} outbreak in ${row.district}`,

            severity:
              mapSeverity(
                affected
              ),

            affectedCount:
              affected,

            status:
              "reviewed",

            location: {

              region:
                row.region ||
                row.state ||
                "Unknown",

              district:
                row.district || "",

              state:
                row.state || "",

              coordinates: {

                lat:
                  safeNumber(
                    row.latitude ||
                    row.Latitude
                  ),

                lng:
                  safeNumber(
                    row.longitude ||
                    row.Longitude
                  ),
              },
            },

            submittedBy:
              seedUser._id,

            // WATER METRICS
            waterMetrics: {

              total_coliform_per_100ml:
                safeNumber(
                  row.total_coliform_per_100ml ||
                  row.Total_Coliform_per_100ml ||
                  row["Total Coliform per 100ml"] ||
                  row["total_coliform_per_100ml"]
                ),

              tds_mg_l:
                safeNumber(
                  row.tds_mg_l ||
                  row.TDS_mg_l ||
                  row["TDS_mg/L"] ||
                  row["tds_mg_l"]
                ),

              nitrate_mg_l:
                safeNumber(
                  row.nitrate_mg_l ||
                  row.Nitrate_mg_l ||
                  row["Nitrate_mg/L"] ||
                  row["nitrate_mg_l"]
                ),

              fluoride_mg_l:
                safeNumber(
                  row.fluoride_mg_l ||
                  row.Fluoride_mg_l ||
                  row["Fluoride_mg/L"] ||
                  row["fluoride_mg_l"]
                ),

              arsenic_ug_l:
                safeNumber(
                  row.arsenic_ug_l ||
                  row.Arsenic_ug_l ||
                  row["Arsenic_ug/L"] ||
                  row["arsenic_ug_l"]
                ),
            },

            // SANITATION
            sanitation: {

              open_defecation_rate:
                safeNumber(
                  row.open_defecation_rate ||
                  row.Open_Defecation_Rate ||
                  row["Open Defecation Rate"] ||
                  row["open_defecation_rate"]
                ),

              toilet_access:
                safeNumber(
                  row.toilet_access ||
                  row.Toilet_Access ||
                  row["Toilet Access"] ||
                  row["toilet_access"]
                ),

              sewage_treatment_pct:
                safeNumber(
                  row.sewage_treatment_pct ||
                  row.Sewage_Treatment_Pct ||
                  row["Sewage Treatment %"] ||
                  row["sewage_treatment_pct"]
                ),

              handwashing_practice:
                safeNumber(
                  row.handwashing_practice ||
                  row.Handwashing_Practice ||
                  row["Handwashing Practice"] ||
                  row["handwashing_practice"]
                ),
            },

            createdAt:
              new Date(),
          };

          batch.push(caseData);

          // INSERT BATCH
          if (
            batch.length >=
            BATCH_SIZE
          ) {

            await Case.insertMany(
              batch
            );

            totalInserted +=
              batch.length;

            console.log(
              `Inserted ${totalInserted} cases`
            );

            batch = [];
          }

        } catch (err) {

          console.log(
            "ROW ERROR:"
          );

          console.log(err);

        } finally {

          stream.resume();
        }
      }
    );

    stream.on(
      "end",

      async () => {

        try {

          // INSERT REMAINING
          if (
            batch.length > 0
          ) {

            await Case.insertMany(
              batch
            );

            totalInserted +=
              batch.length;
          }

          console.log(
            `DONE. Total Inserted: ${totalInserted}`
          );

          process.exit(0);

        } catch (err) {

          console.log(
            "FINAL INSERT ERROR:"
          );

          console.log(err);

          process.exit(1);
        }
      }
    );

    stream.on(
      "error",

      (err) => {

        console.log(
          "CSV ERROR:"
        );

        console.log(err);

        process.exit(1);
      }
    );

  } catch (err) {

    console.log(
      "SEED ERROR:"
    );

    console.log(err);

    process.exit(1);
  }
};

// RUN
seed();