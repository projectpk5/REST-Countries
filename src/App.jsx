import React from "react";
import Input from "./Input";
import Rest from "./Rest";
import MyContext from "./Context/MyContext";
const App = () => {
  return (
    <>
      <MyContext>
        <Input />
        <Rest />
      </MyContext>
    </>
  );
};

export default App;
