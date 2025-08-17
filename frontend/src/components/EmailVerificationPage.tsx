import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setVerified } from "../store/slices/authSlice";

const EmailVerificationPage = () => {
  const [code, setCode] = useState(Array(7).fill(""));
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<HTMLInputElement[]>([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const verifyEmailMutation = useMutation({
    mutationFn: async (verificationCode: string) => {
      const { data } = await api.post(
        "/auth/verify-email",
        { code: verificationCode },
        { withCredentials: true }
      );
      return data;
    },
    onSuccess: (data) => {
      toast.success(data.message || "Email verified successfully!");
      dispatch(setVerified());
      navigate({ to: "/dashboard" });
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || "Verification failed");
      toast.error(err.response?.data?.message || "Verification failed");
    },
  });

  const handleChange = (index: number, value: string) => {
    const newCode = [...code];

    if (value.length > 1) {
      const pastedCode = value.slice(0, 7).split("");
      for (let i = 0; i < 7; i++) {
        newCode[i] = pastedCode[i] || "";
      }
      setCode(newCode);

      let lastFilledIndex = -1;
      for (let i = newCode.length - 1; i >= 0; i--) {
        if (newCode[i] !== "") {
          lastFilledIndex = i;
          break;
        }
      }
      const focusIndex = lastFilledIndex < 6 ? lastFilledIndex + 1 : 6;
      inputRefs.current[focusIndex]?.focus();
    } else {
      newCode[index] = value;
      setCode(newCode);
      if (value && index < 6) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const verificationCode = code.join("");
    if (verificationCode.length !== 7) {
      setError("Please enter all 7 digits");
      return;
    }

    verifyEmailMutation.mutate(verificationCode);
  };

  useEffect(() => {
    if (code.every((digit) => digit !== "")) {
      handleSubmit(new Event("submit") as unknown as React.FormEvent);
    }
  }, [code]);

  return (
    <div className="max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
          Verify Your Email
        </h2>
        <p className="text-center text-gray-300 mb-6">
          Enter the 7-digit code sent to your email address.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  if (el) inputRefs.current[index] = el;
                }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-12 text-center text-2xl font-bold bg-gray-700 text-white border-2 border-gray-600 rounded-lg focus:border-green-500 focus:outline-none"
              />
            ))}
          </div>
          {error && <p className="text-red-500 font-semibold mt-2">{error}</p>}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={
              verifyEmailMutation.isPending || code.some((digit) => !digit)
            }
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 disabled:opacity-50"
          >
            {verifyEmailMutation.isPending ? "Verifying..." : "Verify Email"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default EmailVerificationPage;
