import React from "react";

type ColorBoxProps = {
  color: string;
};

function ColorBox({ color }: ColorBoxProps) {
  const boxStyle: React.CSSProperties = {
    width: "200px",
    height: "200px",
    backgroundColor: color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    margin: "10px",
    fontWeight: "bold",
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div style={boxStyle}>Box</div>
      <div>{color}</div>
    </div>
  );
}

export default function Exercise4() {
  return (
    <div style={{ display: "flex" }}>
      <ColorBox color="red" />
      <ColorBox color="blue" />
      <ColorBox color="green" />
    </div>
  );
}
