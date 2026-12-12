import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

const el = document.getElementById("root");

const app = (
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);

// Prerendered HTML tabhi hydrate hota hai jab wo isi URL ka ho (warna host ka fallback page galat content dikhata)
const here =
  window.location.pathname.length > 1
    ? window.location.pathname.replace(/\/$/, "")
    : "/";
// ?category=... jaise query wale URL par bhi hydrate nahi karna: prerendered HTML hamesha default (pehli) category ka hota hai,
// isliye mismatch (React error #418) aur flicker hota tha. Aise URL par seedha fresh render hota hai.
const hasQuery = window.location.search.length > 0;
if (!hasQuery && el.dataset.path && el.dataset.path === here) {
  hydrateRoot(el, app);
} else {
  el.innerHTML = "";
  createRoot(el).render(app);
}
