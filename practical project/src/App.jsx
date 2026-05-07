

import React, { useState } from "react";
import Parent from "./Parent.jsx";


function App() {
  const [count, setCount] = useState(0);

  function add() {
    setCount(count + 1);
  }

function minus() {
  setCount(count - 1);
}

function clear() {
  setCount(0)
}



return(
  <div>
    <h1>Q1 COUNTER APP </h1>
    <h2>Count = {count}</h2>

    <button onClick={add}> : INCREMENT BUTTON :</button>

    <button onClick={minus}> : Decrement BUTTON :</button>

    <button onClick={clear}> : RESET BUTTON :</button>

    <hr />
    <h1> Q2 Context Api Implementation</h1>
    <Parent />



  </div>
);
}

export default App;