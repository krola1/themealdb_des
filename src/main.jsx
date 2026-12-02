import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { myRouter } from "./router/index.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MealProvider } from "./context/MealContext.jsx";

// new instansce of queryclient class
const myQueryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* queryclientprovider "wrapper" makes tanstack usequery available in the whole component-tree */}
    <QueryClientProvider client={myQueryClient}>
      <MealProvider>
        {/* router provider takes care of routing the application */}
        <RouterProvider router={myRouter} />
      </MealProvider>
    </QueryClientProvider>
  </StrictMode>,
);
