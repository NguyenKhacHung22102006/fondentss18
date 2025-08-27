import React, { useReducer } from "react";
function reducer(state: string, action: { type: string; payload: string }) {
  switch (action.type) {
    case "CHANGE_INPUT":
      return action.payload;
    default:
      return state;
  }
}
function InputText() {
  const [text, dispatch] = useReducer(reducer, "");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "CHANGE_INPUT", payload: e.target.value });
  };
  return (
    <div>
      <h1>{text || "Input change"}</h1>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Nhập gì đó..."
        style={{ padding: "10px", fontSize: "16px" }}
      />
    </div>
  );
}

export default InputText;
