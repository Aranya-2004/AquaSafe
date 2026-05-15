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
  getAlerts,
} from "../../services/alertService";

const Alerts = () => {

  const [alerts,
    setAlerts] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  const [error,
    setError] =
    useState("");

  const [selectedState,
    setSelectedState] =
    useState("All");

  const [selectedSeverity,
    setSelectedSeverity] =
    useState("All");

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

  // FETCH ALERTS
  const fetchAlerts =
    async () => {

      try {

        setLoading(true);

        setError("");

        const data =
          await getAlerts();

        console.log(
          "Alerts:",
          data
        );

        setAlerts(data || []);

      } catch (err) {

        console.error(err);

        setError(
          "Failed to load alerts."
        );

      } finally {

        setLoading(false);
      }
    };

  // INITIAL FETCH
  useEffect(() => {

    fetchAlerts();

  }, []);

  // UNIQUE STATES
  const uniqueStates = [

    "All",

    ...new Set(
      alerts.map(
        alert =>
          alert.location?.state ||

          alert.region ||

          "Unknown"
      )
    ),
  ];

  // FILTERED ALERTS
  const filteredAlerts =
    alerts.filter(
      (alert) => {

        const state =
          alert.location?.state ||

          alert.region ||

          "Unknown";

        const severity =
          alert.severity ||

          alert.priority ||

          "medium";

        if (
          selectedState !== "All" &&
          state !== selectedState
        ) {

          return false;
        }

        if (
          selectedSeverity !== "All" &&
          severity !== selectedSeverity
        ) {

          return false;
        }

        return true;
      }
    );

  return (

    <div
      style={{
        minHeight:
          "calc(100vh - 80px)",

        background:
          "linear-gradient(-45deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)",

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

          @keyframes pulseAlert {

            0% {
              box-shadow:
                0 0 0 0 rgba(220, 53, 69, 0.4);
            }

            70% {
              box-shadow:
                0 0 0 12px rgba(220, 53, 69, 0);
            }

            100% {
              box-shadow:
                0 0 0 0 rgba(220, 53, 69, 0);
            }
          }
        `}
      </style>

      <Card
        className="mx-auto"

        style={{
          background:
            "rgba(255,255,255,0.97)",

          borderRadius:
            "18px",

          boxShadow:
            "0 8px 32px rgba(106,17,203,0.15)",

          maxWidth:
            "1000px",

          width:
            "100%",
        }}
      >

        <Card.Body className="p-4">

          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">

            <Card.Title
              as="h2"
              className="mb-0 fw-bold"
              style={{
                color:
                  "#ff4d4f",
              }}
            >

              Notifications Center

            </Card.Title>

            <Button
              variant="outline-primary"
              onClick={fetchAlerts}
              disabled={loading}
            >

              Refresh

            </Button>

          </div>

          {/* FILTERS */}
          <Row className="mb-4 g-3">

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

          {/* SUMMARY */}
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
                    Total Alerts
                  </h6>

                  <h2>
                    {
                      filteredAlerts.length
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
                    Critical Alerts
                  </h6>

                  <h2>
                    {
                      filteredAlerts.filter(
                        a =>
                          (
                            a.severity ||

                            a.priority
                          ) ===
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
                    Active States
                  </h6>

                  <h2>
                    {
                      uniqueStates.length - 1
                    }
                  </h2>

                </Card.Body>

              </Card>

            </Col>

          </Row>

          {/* LOADING */}
          {loading && (

            <div className="text-center py-5">

              <Spinner
                animation="border"
                variant="primary"
              />

              <p className="mt-3 text-muted">

                Loading alerts...

              </p>

            </div>
          )}

          {/* ERROR */}
          {error && (

            <Alert variant="danger">

              {error}

            </Alert>
          )}

          {/* NO ALERTS */}
          {!loading &&
            filteredAlerts.length === 0 &&
            !error && (

              <Alert variant="info">

                No alerts found.

              </Alert>
            )}

          {/* ALERTS */}
          {!loading &&
            filteredAlerts.map(
              (alert) => {

                const severity =
                  alert.severity ||

                  alert.priority ||

                  "medium";

                const borderColor =
                  severityColors[
                    severity
                  ] || "#2575fc";

                const state =
                  alert.location?.state ||

                  alert.region ||

                  "Unknown";

                return (

                  <Card
                    key={
                      alert._id ||

                      alert.id
                    }

                    className="mb-3"

                    style={{
                      borderLeft:
                        `8px solid ${borderColor}`,

                      borderRadius:
                        "14px",

                      animation:
                        severity ===
                        "critical"

                          ? "pulseAlert 2s infinite"

                          : "none",
                    }}
                  >

                    <Card.Body>

                      <div className="d-flex justify-content-between align-items-start">

                        <div>

                          <h5
                            style={{
                              color:
                                borderColor,

                              fontWeight:
                                700,
                            }}
                          >

                            {
                              alert.disease ||
                              "Unknown Disease"
                            }

                          </h5>

                          <p className="mb-1">

                            <strong>
                              State:
                            </strong>
                            {" "}

                            {state}

                          </p>

                          <p className="mb-1">

                            <strong>
                              Affected:
                            </strong>
                            {" "}

                            {
                              alert.affectedCount ||

                              alert.totalCases ||

                              0
                            }

                          </p>

                          <p className="mb-1">

                            <strong>
                              Severity:
                            </strong>
                            {" "}

                            {severity}

                          </p>

                          {alert.description && (

                            <p
                              className="text-muted mt-2"
                            >

                              {
                                alert.description
                              }

                            </p>
                          )}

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

                              ? "info"

                              : "success"
                          }
                        >

                          {severity.toUpperCase()}

                        </Badge>

                      </div>

                      <div className="d-flex gap-2 mt-3">

                        <Button
                          variant="outline-primary"
                          size="sm"
                        >

                          View Details

                        </Button>

                        <Button
                          variant="outline-danger"
                          size="sm"
                        >

                          Mark Critical

                        </Button>

                      </div>

                    </Card.Body>

                  </Card>
                );
              }
            )}

        </Card.Body>

      </Card>

    </div>
  );
};

export default Alerts;