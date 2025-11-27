import { createBrowserRouter } from "react-router-dom";
import UsersList from "../components/UsersList";
import App from "../App";
import Layout from "../Layout";
import GameDetail from "../pages/GameDetailPage";
import ErrorPage from "../pages/ErrorPage";
import GameDetailPage from "../pages/GameDetailPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement:<ErrorPage/>,
    children: [
      { path: "games", element: <App /> },
      { path: "games/:slug", element: <GameDetailPage /> },
      { path: "users", element: <UsersList /> },
    ],
  },
]);

export default router;
