import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import { setupWorker } from "msw/browser";
import { handlers } from "./api";
import { crearStore } from "./estado";
import App from "./App";
import "./style.css";

async function iniciar() {
  if (location.protocol !== "file:") {
    await setupWorker(...handlers).start({
      serviceWorker: {
        url: new URL("./mockServiceWorker.js", location.href).href,
      },
      onUnhandledRequest: "bypass",
      quiet: true,
    });
  }
  createRoot(document.getElementById("root")).render(
    <Provider store={crearStore()}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>,
  );
}
iniciar().catch(() => {
  document.getElementById("root").textContent =
    "Abre la aplicación en localhost o HTTPS y permite los service workers.";
});
