import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import Bills from "../Pages/Bills";
import Profile from "../Pages/Profile";
import AuthLayout from "../Pages/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivateRoute from "../Provider/PrivateRoute";
import BillsDetails from "../Pages/BillsDetails";
import Loading from "../Components/Loading/Loading";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      {
        path: "bills",
        element: (
          <PrivateRoute>
            <Bills></Bills>
          </PrivateRoute>
        ),
        loader: () => fetch("../BillCard.json"),
        hydrateFallbackElement:<Loading></Loading>
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/bills-details/:id",
    element: (
      <PrivateRoute>
        <BillsDetails></BillsDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("../BillCard.json"),
    hydrateFallbackElement:<Loading></Loading>
  },
  {
    path:"/*",
    element:<ErrorPage></ErrorPage>
  }
]);

export default router;
