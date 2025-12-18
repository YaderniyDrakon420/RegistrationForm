import React from "react";
import ReactDOM from "react-dom/client";
import RegistrationForm from "./components/RegistrationForm";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <RegistrationForm />
  </React.StrictMode>
);