import React from "react";

function Header() {
  return (
    <div style={{ backgroundColor: "#d9d9d9", padding: 20, textAlign: "center", fontWeight: 600 }}>
      Header
    </div>
  );
}

function Menu() {
  return (
    <div style={{ backgroundColor: "#1f2a44", color: "#fff", width: 200, padding: 20, boxSizing: "border-box" }}>
      Menu
    </div>
  );
}

function Main() {
  return (
    <div style={{ flex: 1, backgroundColor: "#f4f6f8", padding: 20, boxSizing: "border-box" }}>
      Main
    </div>
  );
}

function Footer() {
  return (
    <div style={{ backgroundColor: "#d9d9d9", padding: 20, textAlign: "center" }}>
      Footer
    </div>
  );
}

export default function EX6() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <Menu />
        <Main />
      </div>
      <Footer />
    </div>
  );
}
