import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TRPCProvider } from "@/providers/trpc";
import { seedDataIfNeeded } from "@/lib/localData";
import "./index.css";
import App from "./App";

// Seed localStorage with initial data on first load
seedDataIfNeeded();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TRPCProvider>
      <App />
    </TRPCProvider>
  </StrictMode>
);
