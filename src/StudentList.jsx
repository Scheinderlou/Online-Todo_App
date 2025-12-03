import React from "react";
import Student from "./Student";
import "./App.css";


const students = [
  { name: "Jezekiel Javier", course: "BSIT" },
  { name: "Kent Naquines", course: "BSIT" },
  { name: "Cyvielle Lagahid", course: "BSIT" },
  { name: "Herold Omecillo", course: "BSIT" },
  { name: "Jomarie Vicada", course: "BSIT" }
];

function StudentList() {
  return (
   <div className="student-list">
        {students.map((s, index) => (
        <Student key={index} name={s.name} course={s.course} />
        ))}
    </div>

  );
}

export default StudentList;
