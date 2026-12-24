import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { store } from "./store.ts";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import "./i18n.tsx"; // <-- Importa la configuración aquí
//import { LingoProvider } from "@lingo.dev/compiler/react"; //new

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <React.Suspense fallback="loading">
      {/*<LingoProvider devWidget={{ enabled: false }}>*/}
      <Provider store={store}>
        <Toaster />
        <App />
      </Provider>
      {/*</LingoProvider>*/}
    </React.Suspense>
  </React.StrictMode>,
);
