import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/routes.configure";
import "./index.css";
import App from "./App.jsx";
// import { AuthContextProvider } from "./Context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  // <AuthContextProvider>

  <RouterProvider router={router} />,
  {
    /* </AuthContextProvider>, */
  },
);
