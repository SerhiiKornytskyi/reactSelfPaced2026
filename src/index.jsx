import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Module 2:
// * import BrowserRouter from 'react-router-dom'
// * wrap App components with BrowserRouter

// Module 3:
// * import Provider from 'react-redux'
// * wrap your App + Browser with Redux Provider in src/index.js

createRoot(document.getElementById("root")).render(<App />);
