import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import DetailsPage from "../pages/DetailsPage.jsx";

export const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "details/:mealID",
        element: <DetailsPage />,
      },
    ],
  },
]);
