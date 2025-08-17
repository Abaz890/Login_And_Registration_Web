import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials, logout } from "../store/slices/authSlice";
import api from "../lib/axios"; 

export const useAuthCheck = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        const { data } = await api.get("/auth/check-auth", {
          withCredentials: true,
        });

        if (data?.success && data?.user) {
          if (isMounted) dispatch(setCredentials(data.user));
        } else {
          if (isMounted) dispatch(logout());
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        if (isMounted) dispatch(logout());
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return { loading }; 
};
