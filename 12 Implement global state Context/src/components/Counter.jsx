import React, { useContext } from "react";
import AppContext from "../context/AppContext";

const Counter = () => {
  const { count, increment, decrement } = useContext(AppContext);

  return (
    <div className="box">
      <h2>Counter: {count}</h2>
      <button onClick={increment}> + Increase </button>
      <button onClick={decrement}> - Decrease </button>
    </div>
  );
};

export default Counter;
