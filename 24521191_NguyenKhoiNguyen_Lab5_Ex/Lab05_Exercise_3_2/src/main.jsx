import ConsentProvider from './consent/ConsentProvider.jsx';
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./App.jsx";
import AppProvider from "./context/AppProvider.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <ConsentProvider><App /></ConsentProvider>
      </BrowserRouter>
    </AppProvider>
  </StrictMode>
);

