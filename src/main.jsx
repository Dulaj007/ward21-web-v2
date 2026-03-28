import "./index.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Old links have capital letters: /News, /Terms
const address = location.pathname.toLowerCase();
if (address !== location.pathname) location.replace(address + location.search + location.hash);
// The build already contains the HTML of every page, the dev server does not
else if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
