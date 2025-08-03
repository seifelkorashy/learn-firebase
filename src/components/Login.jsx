import React, { useState } from "react";
import { Card, FloatingLabel, Form, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();

  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);
      await login(inputs.email, inputs.password);
      navigate("/", { replace: true });
    } catch {
      setError("Incorrect email or password");
    }
    setLoading(false);
  }

  return (
    <>
      <Card onSubmit={handleSubmit}>
        <Card.Body>
          <h2 className="text-center mb-4">log in</h2>
          {error && (
            <Alert variant="danger" className="text-center">
              {error}
            </Alert>
          )}
          <form>
            <FloatingLabel
              controlId="floatingInput"
              label="Email address"
              className="mb-1"
            >
              <Form.Control
                type="email"
                placeholder="name@example.com"
                value={inputs.email}
                onChange={(e) => {
                  setInputs({
                    ...inputs,
                    email: e.target.value.toLocaleLowerCase(),
                  });
                }}
                required
              />
            </FloatingLabel>
            <div className="w-100 mb-1" style={{textAlign:"right"}}>
              <Link to="/forgot-password"> forgot password</Link>
            </div>
            <FloatingLabel controlId="floatingPassword" label="Password">
              <Form.Control
                type="password"
                placeholder="Password"
                value={inputs.password}
                onChange={(e) => {
                  setInputs({
                    ...inputs,
                    password: e.target.value.toLocaleLowerCase(),
                  });
                }}
                required
              />
            </FloatingLabel>
            <Button
              variant="primary"
              type="submit"
              className="mt-3 w-100"
              disabled={loading}
            >
              log in
            </Button>
          </form>
        </Card.Body>
      </Card>

      <div className="w-100 text-center mt-2">
        you need to? <Link to="/signup">register</Link>
      </div>
    </>
  );
}
