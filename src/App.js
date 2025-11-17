import React, { useState } from "react";
import Header from "./Header";
import Counter from "./Counter";

function App() {
  const [username, setUsername] = useState("Ghada");

  return (
    <div>
      <Header name={username} />
      <Counter />
    </div>
  );
}

export default App;
