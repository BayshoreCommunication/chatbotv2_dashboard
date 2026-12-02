"use client";

import { signinAction, signupAction, verifyOTPAction } from "@/app/actions/auth";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  BiBuilding,
  BiCategory,
  BiEnvelope,
  BiGlobe,
  BiPhone,
  BiShield,
  BiX,
} from "react-icons/bi";

const companyTypes = [
  { label: "Tech Company", value: "tech-company" },
  { label: "Law Firm", value: "law-firm" },
  { label: "Healthcare", value: "healthcare-company" },
  { label: "Real Estate", value: "realestate-company" },
  { label: "Consultancy", value: "consultancy-company" },
  { label: "Agency", value: "agency-company" },
  { label: "Other", value: "other" },
] as const;

const SignupPage = () => {
  // OTP Flow States
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);

  // Form Data States
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    company_name: "",
    company_type: "",
    company_website: "",
    phone_number: "",
  });

  // Form States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  // A brand-new account never has a subscription yet, so unless signup was
  // started from a specific page (e.g. checkout for a chosen plan), send the
  // user straight to pricing to pick a plan.
  const callbackUrl = searchParams.get("callbackUrl") || "/pricing";

  // Step 1: Submit Form → send all data to backend which emails OTP
  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const form = new FormData(e.currentTarget);

    // No password field in this form — generate one so signup/signin still work.
    const password =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);

    const data = {
      email: form.get("email") as string,
      password,
      company_name: form.get("companyName") as string,
      company_type: form.get("companyType") as string,
      company_website: form.get("website") as string,
      phone_number: form.get("phoneNumber") as string,
    };

    try {
      const result = await signupAction(data);
      if (!result.success) {
        setError(typeof result.message === "string" ? result.message : (result.message as any)?.msg || JSON.stringify(result.message));
        return;
      }
      setFormData(data);
      setSuccess(result.message || "OTP sent! Check your email.");
      setShowOTPModal(true);
      // 2-minute countdown
      setOtpTimer(120);
      const interval = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP → backend creates account + returns JWT
  const handleVerifyOTP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const result = await verifyOTPAction(formData.email, otp);
      if (!result.success) {
        setError(typeof result.message === "string" ? result.message : (result.message as any)?.msg || JSON.stringify(result.message));
        return;
      }
      setSuccess(result.message || "Account created! Signing you in...");

      // Account is verified — sign in immediately via NextAuth so a real session is created.
      const signinForm = new FormData();
      signinForm.set("email", formData.email);
      signinForm.set("password", formData.password);
      signinForm.set("callbackUrl", callbackUrl);

      const signinResult = await signinAction(
        { ok: false },
        signinForm,
      );

      if (signinResult.ok) {
        // Full page navigation so server components (layout, navbar) re-render
        // with the fresh session cookie instead of serving a stale RSC cache.
        window.location.href = signinResult.redirectTo || callbackUrl;
        return;
      }

      // Account was created but auto sign-in failed — fall back to manual sign-in.
      setSuccess("Account created! Please sign in to continue...");
      const signInUrl = `/sign-in?callbackUrl=${encodeURIComponent(callbackUrl)}`;
      setTimeout(() => router.push(signInUrl), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP — re-submits all company data to backend
  const handleResendOTP = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await signupAction(formData);
      if (!result.success) {
        setError(typeof result.message === "string" ? result.message : (result.message as any)?.msg || JSON.stringify(result.message));
        return;
      }
      setSuccess(result.message || "OTP resent!");
      setOtpTimer(120);
      const interval = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  // Reusable styles
  const inputClasses =
    "w-full rounded-lg border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10";
  const labelClasses =
    "mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500";

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 pt-8">
      {/* Ambient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -right-[10%] bottom-[20%] h-[500px] w-[500px] rounded-full bg-thunder-black/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />
      </div>

      <div className="container relative z-10 mx-auto flex w-full max-w-2xl flex-col justify-center space-y-8 px-4 py-12">
        {/* Header */}
        <div className="flex flex-col items-center space-y-4 text-center pt-4">
          <div className="space-y-2">
            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold tracking-tight text-gray-900"
            >
              Create Company Account
            </motion.h1>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-500"
            >
              Join us to manage your AI integration effortlessly
            </motion.p>
          </div>
        </div>

        {/* Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/70 p-8 shadow-2xl backdrop-blur-xl"
        >
          {/* Registration Form */}
          <form onSubmit={handleSubmitForm} className="space-y-5">
            {/* Company Name */}
            <div className="space-y-1">
              <label className={labelClasses} htmlFor="companyName">
                <BiBuilding /> Company Name{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                placeholder="Acme Inc."
                required
                className={inputClasses}
              />
            </div>

            {/* Company Type */}
            <div className="space-y-1">
              <label className={labelClasses} htmlFor="companyType">
                <BiCategory /> Company Type{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="companyType"
                  name="companyType"
                  defaultValue=""
                  required
                  className={`${inputClasses} appearance-none`}
                >
                  <option value="" disabled>
                    Select Company Type
                  </option>
                  {companyTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Company Website URL */}
            <div className="space-y-1">
              <label className={labelClasses} htmlFor="website">
                <BiGlobe /> Company Website URL{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                id="website"
                name="website"
                type="url"
                placeholder="https://acme.com"
                required
                className={inputClasses}
              />
            </div>

            {/* Work Email & Phone Number */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-1">
                <label className={labelClasses} htmlFor="email">
                  <BiEnvelope /> Work Email{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  className={inputClasses}
                />
              </div>

              <div className="space-y-1">
                <label className={labelClasses} htmlFor="phoneNumber">
                  <BiPhone /> Phone Number{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  required
                  className={inputClasses}
                />
              </div>
            </div>

            {/* Status Messages */}
            {error && !showOTPModal && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="rounded-lg px-4 py-3 text-sm font-medium bg-red-50 text-red-600"
              >
                {error}
              </motion.div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full transform rounded-xl bg-thunder-black px-4 py-3.5 font-bold text-white shadow-lg shadow-thunder-black/25 transition-all hover:-translate-y-0.5 hover:bg-thunder-black/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <>
                    <BiShield className="inline mr-2" />
                    Create Account
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Footer Link */}
          <div className="mt-8 text-center text-sm">
            <span className="text-gray-500">
              Already registered?{" "}
            </span>
            <Link
              href="/sign-in"
              className="font-semibold text-primary-dark hover:text-primary"
            >
              Sign In to dashboard
            </Link>
          </div>
        </motion.div>
      </div>

      {/* OTP Verification Modal */}
      <AnimatePresence>
        {showOTPModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => !loading && setShowOTPModal(false)}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div
                className="relative w-full max-w-md rounded-2xl border border-white/20 bg-white p-8 shadow-2xl"
                style={{ colorScheme: "light" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => !loading && setShowOTPModal(false)}
                  disabled={loading}
                  className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
                >
                  <BiX className="h-5 w-5" />
                </button>

                {/* Modal Header */}
                <div className="mb-6 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <BiShield className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Verify Your Email
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">
                    We&apos;ve sent a 6-digit code to{" "}
                    <strong>{formData.email}</strong>
                  </p>
                </div>

                {/* OTP Form */}
                <form onSubmit={handleVerifyOTP} className="space-y-6">
                  {/* OTP Input */}
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Enter 6-digit code"
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, ""))
                      }
                      maxLength={6}
                      required
                      style={{ colorScheme: "light" }}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-4 text-center text-xl font-bold tracking-widest text-gray-900 placeholder-gray-400 transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
                    />

                    {/* Timer and Resend */}
                    <div className="flex items-center justify-between text-sm">
                      {otpTimer > 0 ? (
                        <p className="font-mono text-primary-dark">
                          Code expires in {formatTime(otpTimer)}
                        </p>
                      ) : (
                        <p className="text-red-600">
                          Code expired
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={handleResendOTP}
                        disabled={loading || otpTimer > 0}
                        className="font-semibold text-primary-dark hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Resend Code
                      </button>
                    </div>
                  </div>

                  {/* Status Messages */}
                  {(error || success) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className={`rounded-lg px-4 py-3 text-sm font-medium ${
                        error
                          ? "bg-red-50 text-red-600"
                          : "bg-green-50 text-green-600"
                      }`}
                    >
                      {error || success}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading || otp.length !== 6}
                    className="w-full transform rounded-xl bg-thunder-black px-4 py-3.5 font-bold text-white shadow-lg shadow-thunder-black/25 transition-all hover:-translate-y-0.5 hover:bg-thunder-black/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="h-5 w-5 animate-spin"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Creating Account...
                      </span>
                    ) : (
                      "Verify & Create Account"
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SignupPage;
