import React, { useState } from "react";
import "./App.css";


function Student({ name, course }) {
  const [message, setMessage] = useState("");

  const handleEvent = () => {
    setMessage("Event triggered! Student clicked.");
  };

  return (
   <div className="student-card">
    <h2>Student Information</h2>
    <p><strong>Name:</strong> {name}</p>
    <p><strong>Course:</strong> {course}</p>
    <button onClick={handleEvent}>Trigger Event</button>
    {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>

  );
}

export default Student;
