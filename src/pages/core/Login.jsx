import React, {
  useState,
} from "react";

import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
} from "react-bootstrap";

import {
  useAuth,
} from "../../contexts/AuthContext";

import {
  useNavigate,
} from "react-router-dom";



const Login = () => {

  const { login } =
    useAuth();

  const navigate =
    useNavigate();



  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState(null);

  const [loading, setLoading] =
    useState(false);




  // LOGIN
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setError(null);

      setLoading(true);

      try {

        await login(
          email,
          password
        );

        navigate(
          "/role-detect"
        );

      }

      catch (err) {

        setError(

          err.message ||

          "Failed to login"
        );

      }

      finally {

        setLoading(false);

      }
    };




  return (

    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{

        background:
          "linear-gradient(-45deg, #6a11cb, #2575fc, #ff6a00, #ff3cac)",

        backgroundSize:
          "400% 400%",

        animation:
          "gradientMove 15s ease infinite",

        padding:
          "20px",
      }}
    >

      <Container fluid>

        <Row
          className="justify-content-center align-items-center"
        >



          {/* LEFT SIDE */}
          <Col
            md={6}
            className="d-none d-md-flex justify-content-center align-items-center"
          >

            <div className="text-center text-white px-4">

              <h1 className="display-4 fw-bold">

                Welcome to AquaSafe

              </h1>

              <p className="lead">

                AI-powered platform for monitoring
                and predicting waterborne disease
                outbreaks using real-time analytics,
                risk mapping, and intelligent reporting.

              </p>

            </div>

          </Col>





          {/* LOGIN FORM */}
          <Col
            xs={12}
            md={5}
            lg={4}
          >

            <Form
              onSubmit={handleSubmit}
              className="p-3 shadow-lg rounded bg-white login-form"
            >

              <h2 className="mb-2 text-center fw-bold">

                Login

              </h2>

              <p className="text-center text-muted mb-3">

                Access AquaSafe Dashboard

              </p>





              {/* ERROR */}
              {error && (

                <Alert
                  variant="danger"
                  className="py-2"
                >

                  {error}

                </Alert>

              )}






              {/* DEMO ACCOUNTS */}
              <div
                className="mb-3 p-2 rounded"
                style={{

                  background:
                    "#f8f9fa",

                  border:
                    "1px solid #dee2e6",
                }}
              >

                <h6 className="fw-bold mb-2">

                  Demo Accounts

                </h6>





                {[
                  {
                    role:
                      "Citizen",

                    email:
                      "citizen@aquasafe.com",

                    password:
                      "Citizen@123",

                    color:
                      "success",
                  },

                  {
                    role:
                      "Health Worker",

                    email:
                      "healthworker@aquasafe.com",

                    password:
                      "HealthWorker@123",

                    color:
                      "warning",
                  },

                  {
                    role:
                      "Authority",

                    email:
                      "authority@aquasafe.com",

                    password:
                      "Authority@123",

                    color:
                      "primary",
                  },

                  {
                    role:
                      "Admin",

                    email:
                      "admin@aquasafe.com",

                    password:
                      "Admin@123",

                    color:
                      "danger",
                  },

                ].map(
                  (
                    account,
                    index
                  ) => (

                    <div
                      key={index}
                      className="d-flex justify-content-between align-items-center mb-2"
                    >

                      <div>

                        <small
                          className={`fw-bold text-${account.color}`}
                        >

                          {account.role}

                        </small>

                        <div
                          style={{
                            fontSize:
                              "0.82rem",
                          }}
                        >

                          {account.email}

                        </div>

                      </div>





                      <Button
                        size="sm"
                        variant={`outline-${account.color}`}
                        type="button"
                        style={{

                          padding:
                            "2px 10px",

                          fontSize:
                            "0.78rem",
                        }}
                        onClick={() => {

                          setEmail(
                            account.email
                          );

                          setPassword(
                            account.password
                          );
                        }}
                      >

                        Use

                      </Button>

                    </div>
                  )
                )}

              </div>






              {/* EMAIL */}
              <Form.Group
                controlId="email"
                className="mb-2"
              >

                <Form.Label>

                  Email

                </Form.Label>

                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  required
                />

              </Form.Group>






              {/* PASSWORD */}
              <Form.Group
                controlId="password"
                className="mb-2"
              >

                <Form.Label>

                  Password

                </Form.Label>

                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  required
                />

              </Form.Group>






              {/* OPTIONS */}
              <div
                className="d-flex justify-content-between align-items-center mb-2"
              >

                <Form.Check
                  type="checkbox"
                  label="Remember Me"
                />

                <Button
                  variant="link"
                  className="p-0"
                  type="button"
                  style={{
                    fontSize:
                      "0.9rem",
                  }}
                >

                  Forgot Password?

                </Button>

              </div>






              {/* LOGIN BUTTON */}
              <Button
                variant="primary"
                type="submit"
                className="w-100 fw-bold"
                disabled={loading}
              >

                {loading

                  ? "Logging in..."

                  : "Login"}

              </Button>






              {/* REGISTER */}
              <div className="text-center mt-2">

                <small className="text-muted">

                  Don't have an account?{" "}

                  <Button
                    variant="link"
                    className="p-0"
                    type="button"
                    onClick={() =>
                      navigate(
                        "/register"
                      )
                    }
                  >

                    Sign Up

                  </Button>

                </small>

              </div>

            </Form>

          </Col>

        </Row>

      </Container>






      {/* CSS */}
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



          /* INPUT FOCUS */
          input:focus {

            box-shadow:
              0 0 8px rgba(37,117,252,0.4);

            border-color:
              #2575fc;

            outline: none;
          }



          /* BUTTON */
          button {

            transition:
              all 0.2s ease;
          }



          button:hover {

            transform:
              translateY(-1px);

            opacity: 0.96;
          }



          /* LOGIN FORM */
          .login-form {

            transition:
              transform 0.25s ease,
              box-shadow 0.25s ease;
          }



          .login-form:hover {

            transform:
              translateY(-2px);

            box-shadow:
              0 8px 24px rgba(0,0,0,0.12);
          }



          /* MOBILE */
          @media (max-width: 767px) {

            .display-4 {

              font-size: 2rem;
            }

            .lead {

              font-size: 0.95rem;
            }
          }

        `}

      </style>

    </div>
  );
};

export default Login;