import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import FreesunsPrototype from "../app/FreesunsPrototype";
import "../app/globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FreesunsPrototype />
  </StrictMode>,
);
