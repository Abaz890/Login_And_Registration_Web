import {
  createRouter,
  createRoute,
  createRootRoute,
  Outlet,
} from "@tanstack/react-router";

import LoginPage from "./components/LoginPage";
import SignUpPage from "./components/SignUpPage";
import EmailVerificationPage from "./components/EmailVerificationPage.jsx";
import ResetPasswordPage from "./components/ResetPasswordPage.jsx";
import ForgotPasswordPage from "./components/ForgotPasswordPage.jsx";
import DashboardPage from "./components/DashboardPage.js";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFoundPage from "./components/NotFoundPage";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <ProtectedRoute noAuth>
      <LoginPage />
    </ProtectedRoute>
  ),
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: () => (
    <ProtectedRoute noAuth>
      <SignUpPage />
    </ProtectedRoute>
  ),
});

const verifyEmailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/verify-email",
  component: () => (
    <ProtectedRoute verificationRequired>
      <EmailVerificationPage />
    </ProtectedRoute>
  ),
});

const resetPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reset-password",
  component: () => (
    <ProtectedRoute passwordReset>
      <ResetPasswordPage />
    </ProtectedRoute>
  ),
  validateSearch: (search: Record<string, unknown>) => {
    return {
      token: String(search.token || ""),
    };
  },
});

const forgotPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/forgot-password",
  component: () => (
    <ProtectedRoute passwordReset>
      <ForgotPasswordPage />
    </ProtectedRoute>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <ProtectedRoute authRequired>
      <DashboardPage />
    </ProtectedRoute>
  ),
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "$",
  component: NotFoundPage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  signupRoute,
  verifyEmailRoute,
  resetPasswordRoute,
  forgotPasswordRoute,
  dashboardRoute,
  notFoundRoute,
]);

export const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
