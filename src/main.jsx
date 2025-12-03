import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// context (auth)
import { AuthProvider } from "./context/AuthContext.jsx";

// global styles
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/darkmode.css";

// router
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
