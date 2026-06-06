import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { TRPCProvider } from "@/providers/trpc";
import { I18nProvider } from "@/hooks/useTranslation";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <TRPCProvider>
        <I18nProvider>
          <App />
        </I18nProvider>
      </TRPCProvider>
    </BrowserRouter>
  </StrictMode>,
);
