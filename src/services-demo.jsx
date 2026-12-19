import React from "react";
import { createRoot } from "react-dom/client";
import ServicesDemo from "./sections/ServicesDemo.jsx";
import "./services-demo.css";

createRoot(document.getElementById("services-demo-root")).render(
  <React.StrictMode><ServicesDemo /></React.StrictMode>
);