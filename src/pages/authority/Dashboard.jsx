import React, {
  useState,
  useEffect,
} from "react";

import {
  Card,
  Row,
  Col,
  Button,
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  getDashboardData,
} from "../../services/dashboardService";

const Dashboard = () => {

  const [dashboardData,
    setDashboardData] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  const [error,
    setError] =
    useState("");

  const [selectedRegion,
    setSelectedRegion] =
    useState(null);

  // SEVERITY COLORS
  const severityColors = {

    low:
      "#43cea2",

    medium:
      "#faad14",

    high:
      "#ff7a45",

    critical:
      "#ff4d4f",
  };

  // FETCH DASHBOARD
  const fetchDashboard =
    async () => {

      try {

        setLoading(true);

        setError("");

        const data =
          await getDashboardData();

        console.log(
          "Dashboard Data:",
          data
        );

        setDashboardData(data);

        // AUTO SELECT
        if (
          data?.regions?.length > 0
        ) {

          setSelectedRegion(
            data.regions[0]
          );
        }

      } catch (err) {

        console.error(err);

        setError(
          "Failed to load dashboard data."
        );

      } finally {

        setLoading(false);
      }
    };

  useEffect(() => {

    fetchDashboard();

  }, []);

  // LOADING
  if (loading) {

    return (

      <div
        style={{
          minHeight:
            "calc(100vh - 80px)",

          display:
            "flex",

          flexDirection:
            "column",

          alignItems:
            "center",

          justifyContent:
            "center",

          background:
            "linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)",

          color:
            "#fff",
        }}
      >

        <Spinner
          animation="border"
          variant="light"
        />

        <p
          style={{
            marginTop:
              "16px",

            fontSize:
              "1.1rem",
          }}
        >
          Fetching outbreak analytics...
        </p>

      </div>
    );
  }

  // ERROR
  if (error) {

    return (

      <div
        style={{
          minHeight:
            "100vh",

          padding:
            "2rem",
        }}
      >

        <Alert variant="danger">

          {error}

        </Alert>

        <Button
          onClick={fetchDashboard}
        >
          Retry
        </Button>

      </div>
    );
  }

  const regions =
    dashboardData?.regions || [];

  const aiInsights =
    dashboardData?.aiInsights || [];

  const riskGraph =
    dashboardData?.riskGraph || [];

  return (

    <div
      style={{
        minHeight:
          "calc(100vh - 80px)",

        background:
          "linear-gradient(-45deg, #6a11cb, #2575fc, #43cea2, #185a9d)",

        backgroundSize:
          "400% 400%",

        animation:
          "gradientMove 12s ease infinite",

        padding:
          "2rem 1rem",
      }}
    >

      {/* ANIMATION */}
      <style>
        {`
          @keyframes gradientMove {

            0% {
              background-position: 0% 50%;
            }

            50% {
              background-position: 100% 50%;
            }

            100% {
              background-position: 0% 50%;
            }
          }
        `}
      </style>

      <Card
        style={{
          background:
            "rgba(255,255,255,0.97)",

          borderRadius:
            "18px",

          boxShadow:
            "0 8px 32px rgba(106,17,203,0.15)",

          maxWidth:
            "1200px",

          margin:
            "auto",

          padding:
            "2rem",
        }}
      >

        <Card.Body>

          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">

            <Card.Title
              as="h2"
              className="mb-0 fw-bold text-primary"
            >
              AquaSafe -
              Waterborne Disease Dashboard
            </Card.Title>

            <Button
              variant="outline-primary"
              onClick={fetchDashboard}
            >
              Refresh Data
            </Button>

          </div>

          {/* SUMMARY CARDS */}
          <Row className="g-3 mb-4">

            <Col md={3}>

              <Card
                style={{
                  borderRadius:
                    "14px",

                  background:
                    "#2575fc",

                  color:
                    "#fff",
                }}
              >

                <Card.Body>

                  <h6>
                    Total Regions
                  </h6>

                  <h2>
                    {regions.length}
                  </h2>

                </Card.Body>

              </Card>

            </Col>

            <Col md={3}>

              <Card
                style={{
                  borderRadius:
                    "14px",

                  background:
                    "#43cea2",

                  color:
                    "#fff",
                }}
              >

                <Card.Body>

                  <h6>
                    Active Alerts
                  </h6>

                  <h2>
                    {
                      regions.filter(
                        r =>
                          r.activeCases > 200
                      ).length
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

            <Col md={3}>

              <Card
                style={{
                  borderRadius:
                    "14px",

                  background:
                    "#faad14",

                  color:
                    "#fff",
                }}
              >

                <Card.Body>

                  <h6>
                    High Risk Regions
                  </h6>

                  <h2>
                    {
                      regions.filter(
                        r =>
                          r.severity === "high" ||
                          r.severity === "critical"
                      ).length
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

            <Col md={3}>

              <Card
                style={{
                  borderRadius:
                    "14px",

                  background:
                    "#ff4d4f",

                  color:
                    "#fff",
                }}
              >

                <Card.Body>

                  <h6>
                    Critical Cases
                  </h6>

                  <h2>
                    {
                      regions.reduce(
                        (sum, r) =>
                          sum +
                          (
                            r.activeCases || 0
                          ),

                        0
                      )
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

          </Row>

          {/* REGIONS GRID */}
          <Row className="g-3 mb-4">

            {regions.map(
              (region) => (

                <Col
                  key={region.name}

                  xs={12}

                  sm={6}

                  md={4}

                  lg={3}
                >

                  <Card
                    onClick={() =>
                      setSelectedRegion(
                        region
                      )
                    }

                    style={{
                      cursor:
                        "pointer",

                      border:
                        selectedRegion?.name ===
                        region.name

                          ? "3px solid #2575fc"

                          : "none",

                      borderRadius:
                        "16px",

                      background:
                        severityColors[
                          region.severity
                        ] ||

                        region.color ||

                        "#2575fc",

                      color:
                        "#fff",

                      transition:
                        "all 0.3s ease",

                      transform:
                        selectedRegion?.name ===
                        region.name

                          ? "scale(1.03)"

                          : "scale(1)",
                    }}
                  >

                    <Card.Body>

                      <div className="d-flex justify-content-between align-items-start">

                        <h5
                          className="fw-bold"
                        >
                          {region.name}
                        </h5>

                        <Badge bg="light" text="dark">

                          {region.severity ||
                            "medium"}

                        </Badge>

                      </div>

                      <h2
                        style={{
                          fontWeight:
                            700,

                          margin:
                            "16px 0",
                        }}
                      >

                        {region.activeCases || 0}

                      </h2>

                      <div
                        style={{
                          fontSize:
                            "0.95rem",
                        }}
                      >

                        {
                          region.topDisease ||

                          "Disease Data"
                        }

                      </div>

                      <div
                        style={{
                          fontSize:
                            "0.85rem",

                          marginTop:
                            "6px",

                          opacity:
                            0.9,
                        }}
                      >

                        Water Quality:
                        {" "}

                        {
                          region.waterQuality ||

                          "Moderate"
                        }

                      </div>

                    </Card.Body>

                  </Card>

                </Col>
              )
            )}

          </Row>

          {/* REGION DETAILS */}
          {selectedRegion && (

            <Card
              className="mb-4"

              style={{
                borderLeft:
                  `8px solid ${
                    severityColors[
                      selectedRegion.severity
                    ]
                  }`,

                borderRadius:
                  "14px",
              }}
            >

              <Card.Body>

                <Card.Title
                  style={{
                    color:
                      severityColors[
                        selectedRegion.severity
                      ],
                  }}
                >

                  {
                    selectedRegion.name
                  }
                  {" "}
                  -
                  Detailed Analysis

                </Card.Title>

                <Row>

                  <Col md={6}>

                    <p>
                      <strong>
                        Active Cases:
                      </strong>
                      {" "}
                      {
                        selectedRegion.activeCases
                      }
                    </p>

                    <p>
                      <strong>
                        Water Quality:
                      </strong>
                      {" "}
                      {
                        selectedRegion.waterQuality ||
                        "Moderate"
                      }
                    </p>

                    <p>
                      <strong>
                        Main Disease:
                      </strong>
                      {" "}
                      {
                        selectedRegion.topDisease ||
                        "Unknown"
                      }
                    </p>

                  </Col>

                  <Col md={6}>

                    <p>
                      <strong>
                        pH Level:
                      </strong>
                      {" "}
                      {
                        selectedRegion.ph ||
                        "N/A"
                      }
                    </p>

                    <p>
                      <strong>
                        Turbidity:
                      </strong>
                      {" "}
                      {
                        selectedRegion.turbidity ||
                        "N/A"
                      }
                    </p>

                    <p>
                      <strong>
                        Severity:
                      </strong>
                      {" "}
                      {
                        selectedRegion.severity ||
                        "medium"
                      }
                    </p>

                  </Col>

                </Row>

              </Card.Body>

            </Card>
          )}

          {/* AI INSIGHTS */}
          <Card
            style={{
              background:
                "rgba(245,245,255,0.98)",

              borderRadius:
                "16px",
            }}
          >

            <Card.Body>

              <Card.Title
                as="h4"
                className="mb-4 text-primary"
              >

                AI Risk Insights

              </Card.Title>

              <Row>

                {/* CHART */}
                <Col lg={7}>

                  <strong>
                    Outbreak Risk by Region
                  </strong>

                  <div
                    style={{
                      width:
                        "100%",

                      height:
                        "320px",

                      marginTop:
                        "1rem",
                    }}
                  >

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <BarChart
                        data={riskGraph}
                      >

                        <XAxis
                          dataKey="label"
                        />

                        <YAxis />

                        <Tooltip />

                        <Bar
                          dataKey="value"
                          fill="#2575fc"
                          radius={[6, 6, 0, 0]}
                        />

                      </BarChart>

                    </ResponsiveContainer>

                  </div>

                </Col>

                {/* INSIGHTS */}
                <Col lg={5}>

                  <strong>
                    Top Risk Factors
                  </strong>

                  <ul
                    className="mt-3"
                    style={{
                      lineHeight:
                        "1.8",
                    }}
                  >

                    {aiInsights.map(
                      (
                        factor,
                        idx
                      ) => (

                        <li key={idx}>

                          {factor}

                        </li>
                      )
                    )}

                  </ul>

                </Col>

              </Row>

            </Card.Body>

          </Card>

        </Card.Body>

      </Card>

    </div>
  );
};

export default Dashboard;