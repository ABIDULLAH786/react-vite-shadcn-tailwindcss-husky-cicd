import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import { publicRoutes } from "./public.routes";
import { privateRoutes } from "./private.routes";
import ErrorFallback from "@/components/common/ErrorFallback";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: (
       <div className="h-screen w-screen bg-[#0B0E11] flex items-center justify-center">
         {/* You can reuse your ErrorFallback here */}
         <ErrorFallback 
           onRetry={() => window.location.href = "/"} 
           title="System Crushed Please Try Again"
         />
       </div>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/futures/BTCUSDT" replace />,
      },
      {
        path: "futures/:symbol",
        lazy: () => import("@/pages/futures/FuturePage"),
      },
      ...publicRoutes,
      ...privateRoutes,
    ],
  },
]);