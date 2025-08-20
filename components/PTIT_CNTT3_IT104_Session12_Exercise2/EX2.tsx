import React from "react";

function add(a: number, b: number) {
  return a + b;
}

function subtract(a: number, b: number) {
  return a - b;
}

function multiply(a: number, b: number) {
  return a * b;
}

function divide(a: number, b: number) {
  return a / b;
}

export default function Calculation() {
  const a = 10;
  const b = 10;

  return (
    <div>
      <h1>Danh sách kết quả</h1>
      <ul>
        <li>{a} + {b} = {add(a, b)}</li>
        <li>{a} - {b} = {subtract(a, b)}</li>
        <li>{a} * {b} = {multiply(a, b)}</li>
        <li>{a} / {b} = {divide(a, b)}</li>
      </ul>
    </div>
  );
}
