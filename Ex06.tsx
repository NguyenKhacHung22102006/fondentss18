import React, { useReducer } from "react";
function reducer(state: string, action: { type: string; payload: string }) {
  switch (action.type) {
    case "CHANGE_GENDER":
      return action.payload;
    default:
      return state;
  }
}
function InputRadio() {
  const [gender, dispatch] = useReducer(reducer, "Nam");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "CHANGE_GENDER", payload: e.target.value });
  };

  return (
    <div>
      <div>
        <label>
          <input
            type="radio"
            value="Nam"
            checked={gender === "Nam"}
            onChange={handleChange}
          />
          Nam
        </label>
        <br />
        <label>
          <input
            type="radio"
            value="Nữ"
            checked={gender === "Nữ"}
            onChange={handleChange}
          />
          Nữ
        </label>
        <br />
        <label>
          <input
            type="radio"
            value="Khác"
            checked={gender === "Khác"}
            onChange={handleChange}
          />
          Khác
        </label>
      </div>

      <p>Selected gender: {gender}</p>
    </div>
  );
}

export default InputRadio;
