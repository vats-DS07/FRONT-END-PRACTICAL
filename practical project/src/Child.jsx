import React, { useContext } from "react";
import UserContext from "./UserContext.js";

function Child() {
  const data = useContext(UserContext);

  return (
    <div>
      <h2>Child Component</h2>
      <h3>Hello {data}</h3>
    </div>
  );
}

export default Child;


