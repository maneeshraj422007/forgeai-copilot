import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App";

import { CopilotProvider } from "./context/CopilotContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CopilotProvider>
        <App />
      </CopilotProvider>
    </BrowserRouter>
  </StrictMode>
);