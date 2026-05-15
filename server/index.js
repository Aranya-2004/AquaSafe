const express = require("express");

const cors = require("cors");

const dotenv = require("dotenv");

const path = require("path");
const reportRoutes = require('./routes/reportRoutes');
const connectDB = require("./config/db");

dotenv.config({
  path: path.join(__dirname, ".env"),
});

const app = express();


// CONNECT DATABASE
connectDB();


// MIDDLEWARE
app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);


// CORS
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
    ],

    credentials: true,
  })
);


// STATIC UPLOADS
app.use(
  "/uploads",
  express.static(
    path.join(
      __dirname,
      "uploads"
    )
  )
);
app.use(
  "/api/risk",
  require("./routes/risk")
);

// ROUTES
app.use(
  "/api/auth",
  require("./routes/auth")
);

app.use(
  "/api/cases",
  require("./routes/cases")
);

app.use(
  "/api/alerts",
  require("./routes/alerts")
);

app.use(
  "/api/risk",
  require("./routes/risk")
);

app.use('/api/reports', reportRoutes);
// TEST ROUTE
app.get("/", (req, res) => {

  res.json({
    message:
      "AquaSafe API Running",
  });
});


// ERROR HANDLER
app.use(
  (err, req, res, next) => {

    console.error(err);

    res.status(
      err.status || 500
    ).json({

      success: false,

      message:
        err.message ||
        "Server Error",
    });
  }
);


// SERVER
const PORT =
  process.env.PORT || 5001;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
});