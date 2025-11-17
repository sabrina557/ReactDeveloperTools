import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={() => setCount(count + 1)}>+ Ajouter</button>
      <button onClick={() => setCount(count - 1)}>- Retirer</button>
    </div>
  );
}

export default Counter;
