import React, { useReducer } from "react";

// Reducer function
const counterReducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

// Initial state
const initialState = { count: 0 };

function App() {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Count: {state.count}</h1>
      <button
        onClick={() => dispatch({ type: "INCREMENT" })}
        style={{ marginRight: "10px", padding: "10px 20px" }}
      >
        Increment
      </button>
      <button
        onClick={() => dispatch({ type: "DECREMENT" })}
        style={{ padding: "10px 20px" }}
      >
        Decrement
      </button>
    </div>
  );
}

export default App;
