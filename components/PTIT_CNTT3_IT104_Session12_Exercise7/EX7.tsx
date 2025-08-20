import React from "react";

function Header() {
  return (
    <div style={{ backgroundColor: "#95a5a6", padding: 20, textAlign: "center" }}>
      Header
    </div>
  );
}

function Navbar() {
  return (
    <div style={{ backgroundColor: "#7f8c8d", padding: 15, textAlign: "center", color: "white" }}>
      Navigation
    </div>
  );
}

function Menu() {
  return (
    <div style={{ backgroundColor: "#2ecc71", width: "200px", padding: 20, color: "white" }}>
      Menu
    </div>
  );
}

function Cart() {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "5px",
        height: "80px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff"
      }}
    >
      Cart
    </div>
  );
}

function Main() {
  return (
    <div style={{ flex: 1, padding: 20, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px" }}>
      <Cart />
      <Cart />
      <Cart />
      <Cart />
      <Cart />
      <Cart />
      <Cart />
      <Cart />
      <Cart />
    </div>
  );
}

function Article() {
  return (
    <div style={{ backgroundColor: "#3498db", width: "200px", padding: 20, color: "white" }}>
      Article
