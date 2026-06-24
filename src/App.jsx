import React, { useState, useEffect } from "react";
import StudentCard from "./StudentCard";
import Counter from "./Counter";

function App() {
  const students = [
    {
      id: 1,
      name: "Faisal",
      age: 22,
      course: "Software Engineering"
    },
    {
      id: 2,
      name: "Marlon",
      age: 23,
      course: "UI/UX Design"
    },
    {
      id: 3,
      name: "Patrick",
      age: 24,
      course: "Software Engineering & Ai"
    }
  ];

  const [theme, setTheme] = useState("light");
  const [message, setMessage] = useState("");

  useEffect(() => {
    console.log("Application Started");

    setTimeout(() => {
      setMessage("Welcome Student!");
    }, 3000);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={theme}>
      <h1>Student Profile App</h1>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <p>{message}</p>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          age={student.age}
          course={student.course}
        />
      ))}

      <Counter />
    </div>
  );
}

export default App;