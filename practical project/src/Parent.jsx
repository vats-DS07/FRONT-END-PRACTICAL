import React from "react";
import UserContext from "./UserContext.js";
import Child from "./Child.jsx";

function Parent() {
  const name = "Vats";

  return (
    <UserContext.Provider value={name}>
      <div>
        <h2>Parent Component</h2>
        <Child />
      </div>
    </UserContext.Provider>
  );
}

export default Parent;