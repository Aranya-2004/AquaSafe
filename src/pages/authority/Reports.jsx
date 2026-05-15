import React, {
  useEffect,
  useState,
} from "react";

import {
  Card,
  Row,
  Col,
  Button,
  Badge,
  Spinner,
  Alert,
  Form,
} from "react-bootstrap";

import {
  getReports,
} from "../../services/riskService";

// BACKGROUND STYLE
const animatedBgStyle = {

  minHeight:
    "calc(100vh - 80px)",

  background:
    "linear-gradient(-45deg, #43cea2, #185a9d, #a1c4fd, #c2e9fb)",

  backgroundSize:
    "400% 400%",

  animation:
    "gradientMove 12s ease infinite",

  padding:
    "2rem 1rem",
};

const Reports = () => {

  const [reports,
    setReports] =
    useState([]);

  const [filteredReports,
    setFilteredReports] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  const [error,
    setError] =
    useState("");

  const [selectedSeverity,
    setSelectedSeverity] =
    useState("All");

  const [selectedState,
    setSelectedState] =
    useState("All");

  // ANIMATION
  useEffect(() => {

    if (
      !document.getElementById(
        "gradientMoveKeyframes"
      )
    ) {

      const styleSheet =
        document.createElement(
          "style"
        );

      styleSheet.type =
        "text/css";

      styleSheet.id =
        "gradientMoveKeyframes";

      styleSheet.innerText = `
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
      `;

      document.head.appendChild(
        styleSheet
      );
    }

  }, []);

  // FETCH REPORTS
  useEffect(() => {

    const fetchReports =
      async () => {

        try {

          setLoading(true);

          const response =
            await getReports();

          console.log(
            "Reports API:",
            response
          );

          const reportData =

            Array.isArray(response)

              ? response

              : response?.reports ||

                response?.data ||

                [];

          setReports(reportData);

          setFilteredReports(
            reportData
          );

        } catch (err) {

          console.error(err);

          setError(
            "Failed to load reports"
          );

        } finally {

          setLoading(false);
        }
      };

    fetchReports();

  }, []);

  // FILTER REPORTS
  useEffect(() => {

    let updated =
      [...reports];

    if (
      selectedSeverity !== "All"
    ) {

      updated =
        updated.filter(
          report =>

            report.severity ===
            selectedSeverity
        );
    }

    if (
      selectedState !== "All"
    ) {

      updated =
        updated.filter(
          report =>

            report.location?.state ===
            selectedState
        );
    }

    setFilteredReports(
      updated
    );

  }, [
    selectedSeverity,
    selectedState,
    reports,
  ]);

  // UNIQUE STATES
  const uniqueStates = [

    "All",

    ...new Set(
      reports.map(
        report =>

          report.location?.state ||

          "Unknown"
      )
    ),
  ];

  // LOADING
  if (loading) {

    return (

      <div
        style={{
          ...animatedBgStyle,

          display:
            "flex",

          flexDirection:
            "column",

          justifyContent:
            "center",

          alignItems:
            "center",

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
          }}
        >

          Loading outbreak reports...

        </p>

      </div>
    );
  }

  // ERROR
  if (error) {

    return (

      <div style={animatedBgStyle}>

        <Alert
          variant="danger"
          className="m-5"
        >

          {error}

        </Alert>

      </div>
    );
  }

  return (

    <div style={animatedBgStyle}>

      <Card
        style={{
          background:
            "rgba(255,255,255,0.97)",

          borderRadius:
            "18px",

          boxShadow:
            "0 8px 32px rgba(106,17,203,0.15)",

          padding:
            "2rem",

          maxWidth:
            "1200px",

          width:
            "100%",
        }}
      >

        <Card.Body>

          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">

            <Card.Title
              as="h2"
              className="mb-0"
              style={{
                fontWeight:
                  700,

                color:
                  "#185a9d",
              }}
            >

              Outbreak Reports Dashboard

            </Card.Title>

            <Badge
              bg="primary"
              style={{
                fontSize:
                  "1rem",

                padding:
                  "10px 14px",
              }}
            >

              {
                filteredReports.length
              }
              {" "}
              Reports

            </Badge>

          </div>

          {/* FILTERS */}
          <Row className="g-3 mb-4">

            <Col md={6}>

              <Form.Select
                value={selectedState}

                onChange={(e) =>
                  setSelectedState(
                    e.target.value
                  )
                }
              >

                {uniqueStates.map(
                  (state) => (

                    <option
                      key={state}
                    >

                      {state}

                    </option>
                  )
                )}

              </Form.Select>

            </Col>

            <Col md={6}>

              <Form.Select
                value={selectedSeverity}

                onChange={(e) =>
                  setSelectedSeverity(
                    e.target.value
                  )
                }
              >

                <option>
                  All
                </option>

                <option>
                  low
                </option>

                <option>
                  medium
                </option>

                <option>
                  high
                </option>

                <option>
                  critical
                </option>

              </Form.Select>

            </Col>

          </Row>

          {/* SUMMARY CARDS */}
          <Row className="g-3 mb-4">

            <Col md={4}>

              <Card
                style={{
                  background:
                    "#2575fc",

                  color:
                    "#fff",

                  borderRadius:
                    "14px",
                }}
              >

                <Card.Body>

                  <h6>
                    Total Reports
                  </h6>

                  <h2>
                    {
                      filteredReports.length
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

            <Col md={4}>

              <Card
                style={{
                  background:
                    "#ff4d4f",

                  color:
                    "#fff",

                  borderRadius:
                    "14px",
                }}
              >

                <Card.Body>

                  <h6>
                    Critical Reports
                  </h6>

                  <h2>
                    {
                      filteredReports.filter(
                        r =>
                          r.severity ===
                          "critical"
                      ).length
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

            <Col md={4}>

              <Card
                style={{
                  background:
                    "#43cea2",

                  color:
                    "#fff",

                  borderRadius:
                    "14px",
                }}
              >

                <Card.Body>

                  <h6>
                    Total Affected
                  </h6>

                  <h2>
                    {
                      filteredReports.reduce(
                        (
                          sum,
                          report
                        ) =>

                          sum +

                          (
                            report.affectedCount ||
                            0
                          ),

                        0
                      )
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

          </Row>

          {/* NO REPORTS */}
          {filteredReports.length === 0 ? (

            <Alert variant="warning">

              No reports found

            </Alert>

          ) : (

            <Row className="g-4">

              {filteredReports.map(
                (
                  report,
                  idx
                ) => {

                  const severity =
                    report.severity ||
                    "low";

                  const borderColor =

                    severity ===
                    "critical"

                      ? "#ff4d4f"

                      : severity ===
                        "high"

                      ? "#faad14"

                      : severity ===
                        "medium"

                      ? "#2575fc"

                      : "#43cea2";

                  return (

                    <Col
                      key={
                        report._id ||
                        idx
                      }

                      xs={12}

                      md={6}

                      lg={4}
                    >

                      <Card
                        style={{
                          borderLeft:
                            `8px solid ${borderColor}`,

                          borderRadius:
                            "14px",

                          boxShadow:
                            "0 4px 16px rgba(0,0,0,0.08)",

                          height:
                            "100%",
                        }}
                      >

                        <Card.Body>

                          {/* HEADER */}
                          <div className="d-flex justify-content-between align-items-start mb-3">

                            <div>

                              <h5
                                style={{
                                  fontWeight:
                                    700,

                                  color:
                                    borderColor,
                                }}
                              >

                                {
                                  report.title ||

                                  `${report.disease} Outbreak Report`
                                }

                              </h5>

                              <small
                                className="text-muted"
                              >

                                {
                                  report.location?.state ||
                                  "Unknown State"
                                }

                              </small>

                            </div>

                            <Badge
                              bg={
                                severity ===
                                "critical"

                                  ? "danger"

                                  : severity ===
                                    "high"

                                  ? "warning"

                                  : severity ===
                                    "medium"

                                  ? "primary"

                                  : "success"
                              }
                            >

                              {
                                severity.toUpperCase()
                              }

                            </Badge>

                          </div>

                          {/* DETAILS */}
                          <Card.Text>

                            <strong>
                              Disease:
                            </strong>
                            {" "}

                            {
                              report.disease ||
                              "N/A"
                            }

                          </Card.Text>

                          <Card.Text>

                            <strong>
                              Affected:
                            </strong>
                            {" "}

                            {
                              report.affectedCount ||

                              report.totalAffected ||

                              report.cases ||

                              0
                            }

                          </Card.Text>

                          <Card.Text>

                            <strong>
                              Region:
                            </strong>
                            {" "}

                            {
                              report.location?.region ||

                              report.region ||

                              "Unknown"
                            }

                          </Card.Text>

                          {/* WATER METRICS */}
                          <div
                            style={{
                              background:
                                "#f8f9fa",

                              borderRadius:
                                "10px",

                              padding:
                                "10px",

                              marginTop:
                                "12px",
                            }}
                          >

                            <strong>
                              Water Metrics
                            </strong>

                            <p className="mb-1 mt-2">

                              TDS:
                              {" "}

                              {
                                report.waterMetrics
                                  ?.tds_mg_l ||

                                "N/A"
                              }

                            </p>

                            <p className="mb-1">

                              Nitrate:
                              {" "}

                              {
                                report.waterMetrics
                                  ?.nitrate_mg_l ||

                                "N/A"
                              }

                            </p>

                            <p className="mb-1">

                              Fluoride:
                              {" "}

                              {
                                report.waterMetrics
                                  ?.fluoride_mg_l ||

                                "N/A"
                              }

                            </p>

                          </div>

                          {/* BUTTONS */}
                          <div className="d-flex gap-2 mt-3">

                            <Button
                              variant="outline-primary"
                              size="sm"
                            >

                              Download

                            </Button>

                            <Button
                              variant="outline-info"
                              size="sm"
                            >

                              Forward

                            </Button>

                          </div>

                        </Card.Body>

                      </Card>

                    </Col>
                  );
                }
              )}

            </Row>
          )}

        </Card.Body>

      </Card>

    </div>
  );
};

export default Reports;