import { type RouteObject, redirect } from "react-router-dom";

const authLoader = async () => {
  const user = localStorage.getItem("userData");
  if (!user) {
    throw redirect(`/login?redirectTo=${encodeURIComponent(window.location.pathname)}`);
  }
  return { isAuthenticated: true };
};

export const privateRoutes: RouteObject[] = [
  {
    // Wrapping all private routes in a single loader
    loader: authLoader,
    children: [
      {
        path: "wallet",
        element: <div>Wallet Page (Protected)</div>,
      },
      {
        path: "settings",
        element: <div>User Settings</div>,
      },
      {
        path: "profile",
        element: <div>User Profile</div>,
      },
      // Every route added here is automatically protected
    ],
  },
];