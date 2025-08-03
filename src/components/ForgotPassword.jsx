import React, { useState } from "react";
import { Card, FloatingLabel, Form, Button, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function ForgotPassword() {
  const { resetPassword } = useAuth();

  const [inputs, setInputs] = useState({
    email: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    console.log("hello")

    try {
      setError("");
      setLoading(true);
      await resetPassword(inputs.email);
      setError("check your email in spam to reset password")
    } catch  {
      setError("faild to reset password");
    }
    setLoading(false);
  }
  return (
    <>
      <Card>
        <Card.Body>
          <h2 className="text-center mb-4">reset password</h2>
          {error && <Alert variant="danger" className="text-center">{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <FloatingLabel
              controlId="floatingInput"
              label="Email address"
              className="mb-3"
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

            <Button variant="primary" type="submit" className="mt-1 w-100" disabled={loading}>
              Reset Password
            </Button>
          </form>

          <div className="w-100 text-center mt-3">
            <Link to="/login">log in</Link>
          </div>
        </Card.Body>
      </Card>

      <div className="w-100 text-center mt-2">
        you need to? <Link to="/signup">register</Link>
      </div>
    </>
  );
}
