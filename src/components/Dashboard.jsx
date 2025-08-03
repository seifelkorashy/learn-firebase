import React, { useState } from "react";
import { Card, Button , Alert } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { currentUser , logOut} = useAuth();
  const [error , setError] = useState("")
  const navigate = useNavigate()

  return (
    <>
      <Card>
        <Card.Body>
          <h2 className="text-center mb-4">dashboard</h2>
          {error && <Alert variant="danger" className="text-center">{error}</Alert>}
          <p style={{ fontSize: "20px" }}>email: {currentUser?.email}</p>
          <p style={{ fontSize: "20px" }}>user: {currentUser?.displayName}</p>

          <Button
            variant="primary"
            type="submit"
            className="mt-3 w-100"
            onClick={async () => {
              setError("")
              try {
                await logOut()
                navigate("/login")
              } catch (error){
                setError("faild to log out")
                console.log(error)
              }
            }}
          >
            log out
          </Button>
        </Card.Body>
      </Card>
    </>
  );
}
