import React, {
  useEffect,
  useState,
} from "react";

import {
  Card,
  Row,
  Col,
  Spinner,
  Alert,
  Container,
  Badge,
} from "react-bootstrap";

import {
  getRiskMap,
} from "../../services/riskService";



const RiskMap = () => {

  const [areaData, setAreaData] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");



  // FETCH DATA FROM BACKEND
  useEffect(() => {

    const fetchData =
      async () => {

        try {

          setLoading(true);

          setError("");



          // API CALL
          const response =
            await getRiskMap();



          console.log(
            "Backend Response:",
            response
          );



          /*
            POSSIBLE BACKEND RESPONSES:

            1.
            {
              success: true,
              riskData: [...]
            }

            2.
            {
              data: {
                success: true,
                riskData: [...]
              }
            }
          */



          // HANDLE BOTH CASES
          const data =

            response?.riskData ||

            response?.data?.riskData ||

            [];



          // SAFE ARRAY CHECK
          const normalizedData =

            Array.isArray(data)

              ? data

              : [];



          setAreaData(
            normalizedData
          );

        }

        catch (err) {

          console.error(
            "Risk Fetch Error:",
            err
          );

          setError(

            err?.response?.data
              ?.message ||

              err?.message ||

              "Failed to load risk data"
          );

        }

        finally {

          setLoading(false);

        }
      };



    fetchData();

  }, []);





  // LOADING SCREEN
  if (loading) {

    return (

      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          height: "60vh",
        }}
      >

        <Spinner
          animation="border"
          variant="primary"
        />

      </div>
    );
  }





  // ERROR SCREEN
  if (error) {

    return (

      <Container className="mt-5">

        <Alert variant="danger">

          {error}

        </Alert>

      </Container>
    );
  }





  return (

    <Container className="mt-4">

      <div
        className="d-flex justify-content-between align-items-center mb-4"
      >

        <h2
          style={{
            fontWeight: "700",
          }}
        >
          Waterborne Disease Risk Map
        </h2>

      </div>





      {/* NO DATA */}
      {areaData.length === 0 ? (

        <Alert variant="warning">

          No risk data found

        </Alert>

      ) : (

        <Row>

          {areaData.map(
            (
              area,
              index
            ) => (

              <Col
                md={4}
                sm={6}
                xs={12}
                className="mb-4"
                key={index}
              >

                <Card
                  style={{

                    borderRadius: "16px",

                    overflow: "hidden",

                    boxShadow:
                      "0 4px 18px rgba(0,0,0,0.08)",

                    borderLeft:

                      area.riskScore >= 3

                        ? "8px solid #dc3545"

                        : area.riskScore >= 2

                        ? "8px solid #fd7e14"

                        : "8px solid #198754",

                    transition:
                      "0.3s ease",
                  }}
                >

                  <Card.Body>

                    {/* REGION */}
                    <Card.Title
                      style={{
                        fontWeight: "700",
                        fontSize: "1.3rem",
                      }}
                    >

                      {area.region}

                    </Card.Title>





                    {/* RISK LEVEL */}
                    <div className="mb-3">

                      <Badge
                        bg={

                          area.riskScore >= 3

                            ? "danger"

                            : area.riskScore >= 2

                            ? "warning"

                            : "success"
                        }
                      >

                        {area.riskScore >= 3

                          ? "High Risk"

                          : area.riskScore >= 2

                          ? "Medium Risk"

                          : "Low Risk"}

                      </Badge>

                    </div>





                    {/* DETAILS */}
                    <Card.Text>

                      <strong>
                        Risk Score:
                      </strong>{" "}

                      {area.riskScore}

                    </Card.Text>





                    <Card.Text>

                      <strong>
                        Total Cases:
                      </strong>{" "}

                      {area.totalCases}

                    </Card.Text>





                    <Card.Text>

                      <strong>
                        Total Affected:
                      </strong>{" "}

                      {area.totalAffected}

                    </Card.Text>





                    {/* DISEASES */}
                    <div className="mt-3">

                      <strong>
                        Diseases:
                      </strong>

                      {Array.isArray(
                        area.diseases
                      ) &&

                      area.diseases.length > 0 ? (

                        <ul className="mt-2">

                          {area.diseases.map(
                            (
                              disease,
                              idx
                            ) => (

                              <li key={idx}>

                                {disease}

                              </li>
                            )
                          )}

                        </ul>

                      ) : (

                        <p className="text-muted mt-2">

                          No disease data

                        </p>
                      )}

                    </div>

                  </Card.Body>

                </Card>

              </Col>
            )
          )}

        </Row>
      )}

    </Container>
  );
};

export default RiskMap;