import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Toaster } from 'sonner';
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {process.env.NODE_ENV === 'production' ? (
      <HashRouter>
        <App />
        <Toaster />
      </HashRouter>
    ) : (
      <BrowserRouter>
        <App />
        <Toaster />
      </BrowserRouter>
    )}
  </StrictMode>
);