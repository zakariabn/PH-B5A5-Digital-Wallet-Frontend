import App from "@/App";
import DashboardLayout from "@/components/layout/DashboardLayout";
import WalletAppLayout from "@/components/layout/WalletAppLayout";
import { roles } from "@/constant";
import LoginPage from "@/pages/auth/LoginPage";
import RegistrationPage from "@/pages/auth/RegistrationPage";
import DashboardRootPage from "@/pages/dashboard/DashboardRootPage";
import LandingPage from "@/pages/LandingPage";
import NotFoundPage from "@/pages/other/NotFoundPage";
import UnauthorizedPage from "@/pages/other/UnauthorizedPage";
import WalletHomePage from "@/pages/walletApp/WalletHomePage";
import type { TRole } from "@/types";
import {
  generateSubRoutes,
  walletProtectedRoutes,
} from "@/utils/generateRoutes";
import { withAuth } from "@/utils/withAuth";
import { withAuthV2 } from "@/utils/withAuthV2";
import { createBrowserRouter, Navigate } from "react-router";
import { adminDashBoardItems } from "./adminDashboardItems";

import { publicRouteItems } from "./publicRouteItems";
import { userDashBoardItems } from "./userDashboardItems";
import { walletCommonRoutesItems, walletNavItems } from "./WalletAppRouteItems";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: LandingPage },
      ...generateSubRoutes(publicRouteItems),
    ],
  },
  {
    path: "/app",
    Component: withAuth(WalletAppLayout),
    children: [
      { index: true, Component: WalletHomePage },
      { path: "/app/home", Component: () => <Navigate to='/app' replace /> },
      ...generateSubRoutes(walletNavItems),
      ...generateSubRoutes(walletCommonRoutesItems),
      ...generateSubRoutes(walletProtectedRoutes),
    ],
  },
  {
    path: "/dashboard",
    Component: withAuthV2(DashboardLayout),
    children: [
      {
        index: true,
        Component: DashboardRootPage,
      },
      {
        path: "user",
        children: generateSubRoutes(userDashBoardItems),
        handle: { requiredRole: [...Object.values(roles)] as TRole[] },
      },
      {
        path: "admin",
        children: generateSubRoutes(adminDashBoardItems),
        handle: { requiredRole: roles.admin as TRole },
      },
    ],
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegistrationPage,
  },

  {
    path: "/unauthorized",
    Component: UnauthorizedPage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);
