import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SWRConfig } from "swr";
import { ToastContainer, Bounce } from "react-toastify";
import "bootswatch/dist/cerulean/bootstrap.css";

import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SWRConfig
      value={{
        revalidateOnFocus: false,
        dedupingInterval: 10000,
        errorRetryCount: 3,
      }}
    >
      <App />
      <ToastContainer
        position="bottom-left"
        pauseOnHover={true}
        theme="dark"
        transition={Bounce}
      />
    </SWRConfig>
  </StrictMode>
);
