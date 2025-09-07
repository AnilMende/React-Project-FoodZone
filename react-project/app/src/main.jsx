import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { createGlobalStyle } from "styled-components";

const GlobaStyle = createGlobalStyle`
  *{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
  }

  body{
    background-color: #393939;
    color: white;
    min-height: 100vh;
    font-family: "Inter";
  }
`
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GlobaStyle/>
    <App />
  </React.StrictMode>
);
