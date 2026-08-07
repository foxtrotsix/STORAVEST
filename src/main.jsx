import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import App from "./App";
import "./styles/site.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {!matchMedia("(prefers-reduced-motion: reduce)").matches && (
      <ReactLenis root options={{ anchors: true }} />
    )}
    <App />
  </StrictMode>,
);
