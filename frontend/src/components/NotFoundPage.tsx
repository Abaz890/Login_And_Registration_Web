import { useSelector } from "react-redux";
import { useNavigate } from "@tanstack/react-router";
import type { RootState } from "../store/store";

const NotFoundPage = () => {
  const { isAuthenticated, isVerified } = useSelector(
    (state: RootState) => state.auth
  );
  const navigate = useNavigate();

  const goHome = () => {
    if (isAuthenticated && isVerified) {
      navigate({ to: "/dashboard", replace: true });
    } else {
      navigate({ to: "/", replace: true });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center text-white">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-6">Page Not Found</p>
      <button
        onClick={goHome}
        className="px-6 py-3 bg-green-600 rounded-lg font-semibold hover:bg-green-700"
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFoundPage;
