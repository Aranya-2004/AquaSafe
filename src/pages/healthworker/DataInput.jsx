import React, {
  useState,
  useEffect,
} from "react";

import {
  Card,
  Form,
  Button,
  Alert,
  ListGroup,
  Badge,
  Spinner,
} from "react-bootstrap";

import {
  submitCase,
} from "../../services/caseService.js";



const animatedBgStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(-45deg, #43cea2, #185a9d, #a1c4fd, #c2e9fb)",
  backgroundSize: "400% 400%",
  animation:
    "gradientMove 12s ease infinite",
  padding: "2rem 0",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
};



const SubmitReport = () => {

  const [disease, setDisease] =
    useState("");

  const [severity, setSeverity] =
    useState("low");

  const [affectedCount,
    setAffectedCount] =
    useState("");

  const [region, setRegion] =
    useState("");

  const [district,
    setDistrict] =
    useState("");

  const [stateName,
    setStateName] =
    useState("");

  const [file, setFile] =
    useState(null);

  const [loading,
    setLoading] =
    useState(false);

  const [success,
    setSuccess] =
    useState("");

  const [error,
    setError] =
    useState("");

  const [history,
    setHistory] =
    useState([]);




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




  // SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setError("");

      setSuccess("");



      if (
        !disease ||
        !region ||
        !affectedCount
      ) {

        setError(
          "Please fill all required fields"
        );

        return;
      }



      try {

        setLoading(true);



        const formData =
          new FormData();



        formData.append(
          "disease",
          disease
        );

        formData.append(
          "severity",
          severity
        );

        formData.append(
          "affectedCount",
          affectedCount
        );

        formData.append(
          "description",
          `${disease} outbreak reported`
        );



        // LOCATION
        formData.append(
          "region",
          region
        );

        formData.append(
          "district",
          district
        );

        formData.append(
          "state",
          stateName
        );



        // DEFAULT COORDINATES
        formData.append(
          "lat",
          22.57
        );

        formData.append(
          "lng",
          88.36
        );



        // FILE
        if (file) {

          formData.append(
            "files",
            file
          );
        }



        console.log(
          "Submitting:",
          Object.fromEntries(
            formData.entries()
          )
        );



        const response =
          await submitCase(
            formData
          );



        console.log(
          "Backend Response:",
          response
        );



        setSuccess(
          "Report submitted successfully!"
        );



        setHistory([
          {
            name:
              file?.name ||
              disease,

            status:
              "Success",
          },

          ...history,
        ]);



        // RESET
        setDisease("");

        setSeverity("low");

        setAffectedCount("");

        setRegion("");

        setDistrict("");

        setStateName("");

        setFile(null);

      }

      catch (err) {

        console.error(err);

        setError(
          err?.response?.data
            ?.message ||

            "Failed to submit report"
        );

      }

      finally {

        setLoading(false);
      }
    };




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
            "650px",

          width:
            "100%",
        }}
      >

        <Card.Body>

          <Card.Title
            as="h2"
            className="mb-4 text-center"
            style={{
              fontWeight: 700,

              color: "#185a9d",
            }}
          >
            Submit Local Health Data
          </Card.Title>




          {error && (

            <Alert variant="danger">

              {error}

            </Alert>
          )}



          {success && (

            <Alert variant="success">

              {success}

            </Alert>
          )}




          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">

              <Form.Label>
                Disease
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="e.g. Cholera"
                value={disease}
                onChange={(e) =>
                  setDisease(
                    e.target.value
                  )
                }
                required
              />

            </Form.Group>




            <Form.Group className="mb-3">

              <Form.Label>
                Severity
              </Form.Label>

              <Form.Select
                value={severity}
                onChange={(e) =>
                  setSeverity(
                    e.target.value
                  )
                }
              >

                <option value="low">
                  Low
                </option>

                <option value="medium">
                  Medium
                </option>

                <option value="high">
                  High
                </option>

                <option value="critical">
                  Critical
                </option>

              </Form.Select>

            </Form.Group>




            <Form.Group className="mb-3">

              <Form.Label>
                Affected Count
              </Form.Label>

              <Form.Control
                type="number"
                placeholder="e.g. 120"
                value={affectedCount}
                onChange={(e) =>
                  setAffectedCount(
                    e.target.value
                  )
                }
                required
              />

            </Form.Group>




            <Form.Group className="mb-3">

              <Form.Label>
                Region
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="e.g. Kolkata"
                value={region}
                onChange={(e) =>
                  setRegion(
                    e.target.value
                  )
                }
                required
              />

            </Form.Group>




            <Form.Group className="mb-3">

              <Form.Label>
                District
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="e.g. Salt Lake"
                value={district}
                onChange={(e) =>
                  setDistrict(
                    e.target.value
                  )
                }
              />

            </Form.Group>




            <Form.Group className="mb-3">

              <Form.Label>
                State
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="e.g. West Bengal"
                value={stateName}
                onChange={(e) =>
                  setStateName(
                    e.target.value
                  )
                }
              />

            </Form.Group>




            <Form.Group className="mb-3">

              <Form.Label>
                Upload Report
              </Form.Label>

              <Form.Control
                type="file"
                onChange={(e) =>
                  setFile(
                    e.target.files[0]
                  )
                }
              />

            </Form.Group>




            <Button
              type="submit"
              className="w-100"
              disabled={loading}
            >

              {loading ? (

                <Spinner
                  size="sm"
                  animation="border"
                />

              ) : (

                "Submit Report"
              )}

            </Button>

          </Form>




          {/* HISTORY */}
          <Card.Title
            as="h5"
            className="mt-4 mb-3"
          >
            Upload History
          </Card.Title>



          <ListGroup>

            {history.map(
              (
                item,
                idx
              ) => (

                <ListGroup.Item
                  key={idx}
                  className="d-flex justify-content-between align-items-center"
                >

                  {item.name}

                  <Badge bg="success">

                    {item.status}

                  </Badge>

                </ListGroup.Item>
              )
            )}

          </ListGroup>

        </Card.Body>

      </Card>

    </div>
  );
};

export default SubmitReport;