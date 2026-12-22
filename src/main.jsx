import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { TodosProvider } from "./context/TodosContext.jsx"; // NEW

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* NEW: the Provider wraps App */}
    <TodosProvider>
      <App />
    </TodosProvider>
  </StrictMode>,
);
