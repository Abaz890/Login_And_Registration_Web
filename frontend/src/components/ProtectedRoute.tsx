import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useAuthCheck } from "../hooks/useAuthCheck";
import { Loader } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  authRequired?: boolean;
  noAuth?: boolean;
  verificationRequired?: boolean;
  passwordReset?: boolean;
}

const ProtectedRoute = ({
  children,
  authRequired,
  noAuth,
  verificationRequired,
  passwordReset,
}: ProtectedRouteProps) => {
  const { isAuthenticated, isVerified } = useSelector(
    (state: RootState) => state.auth
  );
  const navigate = useNavigate();
  const loading = useAuthCheck();

  useEffect(() => {
    if (loading) return;

    if (authRequired) {
      if (!isAuthenticated) {
        navigate({ to: "/", replace: true });
      } else if (!isVerified) {
        navigate({ to: "/verify-email", replace: true });
      }
    }

    if (verificationRequired) {
      if (!isAuthenticated) {
        navigate({ to: "/", replace: true });
      } else if (isVerified) {
        navigate({ to: "/dashboard", replace: true });
      }
    }

    if (noAuth) {
      if (isAuthenticated && isVerified) {
        navigate({ to: "/dashboard", replace: true });
      } else if (isAuthenticated && !isVerified) {
        navigate({ to: "/verify-email", replace: true });
      }
    }

    if (passwordReset) {
      if (isAuthenticated) {
        navigate({ to: "/dashboard", replace: true });
      }
    }
  }, [
    authRequired,
    noAuth,
    verificationRequired,
    passwordReset,
    isAuthenticated,
    isVerified,
    navigate,
    loading,
  ]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-3 text-white">
        <Loader className="h-10 w-10 animate-spin text-green-400" />
        <span className="text-lg">Checking authentication...</span>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
