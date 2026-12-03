import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import DetailsPage from "../pages/DetailsPage.jsx";
import SearchPage from "../pages/SearchPage.jsx";

export const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <SearchPage /> },
      {
        path: "details/:mealID",
        element: <DetailsPage />,
      },
    ],
  },
]);
