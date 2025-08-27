import React, { useState, useCallback } from "react";
function ColorPicker() {
  const [color, setColor] = useState("");
  const handleChangeColor = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  }, []);
  return (
    <div>
      <input type="color" value={color} onChange={handleChangeColor} />
      <p>Màu người dùng chọn:</p>
      <div style={{ width: "50px", height: "20px", backgroundColor: color || "white", border: "1px solid #000" }}></div>

      <p>Màu hiển thị:</p>
      <div style={{ width: "200px", height: "100px", backgroundColor: color || "white", border: "1px solid #000" }}></div>
    </div>
  );
}

export default ColorPicker;
