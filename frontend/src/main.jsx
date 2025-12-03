import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx"; // check path
import { Provider } from "react-redux";
import { store } from "./redux/store.js"; // check path
import "./index.css"; // Tailwind should be imported

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
