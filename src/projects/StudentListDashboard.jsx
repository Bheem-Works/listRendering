import React from "react";

function StudentListDashboard() {
  const students = [
    {
      id: 1,
      name: "vim",
      marks: 75,
    },
    {
      id: 2,
      name: "Kim miso",
      marks: 30,
    },
    {
      id: 3,
      name: "Kim michi",
      marks: 80,
    },
  ];

  const studentResult = students.map((std) => {
    return (
      <div key={std.id}>
        <p>{std.name}</p>
        {std.marks >= 40 ? (
          <span style={{ color: "green" }}>Pass</span>
        ) : (
          <span style={{ color: "red", fontFamily: "monospace" }}>Fail</span>
        )}
      </div>
    );
  });
  return (
    <div>
      <h1>{studentResult}</h1>
    </div>
  );
}

export default StudentListDashboard;
