import { createBrowserRouter } from "react-router-dom";
import MainLayoute from "../Layoutes/MainLayoute";
import Home from "../Home/Home";
import Login from "../Pages/Login";
import SingUp from "../Pages/SingUp";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayoute />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },

      {
        path:"/signUp",
        element:<SingUp/>

      }
    ],
    
  },
]);
