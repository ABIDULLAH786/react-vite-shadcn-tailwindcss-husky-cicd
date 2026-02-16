import { type RouteObject } from "react-router-dom";

export const publicRoutes: RouteObject[] = [
  {
    path: "login",
    element: <div>Login Page</div>,
  },
  {
    path: "register",
    element: <div>Register Page</div>,
  },
  // Add more public pages like 'Contact' or 'FAQ' here
];