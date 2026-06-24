import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter Updated");
  }, [count]);

  return (
    <div>
      <h2>Students Viewed: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        View Student
      </button>
    </div>
  );
}

export default Counter;