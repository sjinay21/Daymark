"use client";

import { useState } from "react";
// import Image from "next/image";
import Link from "next/link";
// import { useRouter } from "next/navigation";
import { ROUTES, useAppNavigation } from "@/hooks/useNavigation";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
// import BrandLogo from "@/components/layout/BrandLogo";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Logo from "@/components/ui/Logo";
import {
  showErrorToast,
  showSuccessToast,
  TOAST_MESSAGES,
} from "@/components/ui/Toast";
import { registerSchema } from "@/components/schema/validation";
// import { registerUser, saveAuthSession } from "@/services/authService";
import { registerUser } from "@/services/authService";

export default function RegisterPage() {
  // const router = useRouter();
  const { goToLogin } = useAppNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = { name, email, password, confirmPassword };

    try {
      await registerSchema.validate(formData, { abortEarly: false });

      setErrors({});
      setMessage("");
      setLoading(true);

      const response = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errMsg = result.message || TOAST_MESSAGES.REGISTER_ERROR;
        setIsSuccess(false);
        setMessage(errMsg);
        showErrorToast(errMsg);
        return;
      }

      /*
      if (result.token) {
        saveAuthSession(result.token, result.user);
      }
      */

      const successMsg = result.message || TOAST_MESSAGES.REGISTER_SUCCESS;
      setIsSuccess(true);
      setMessage(successMsg);
      showSuccessToast(successMsg);
      // router.push("/login");
      goToLogin();
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          newErrors[err.path] = err.message;
        }
        setErrors(newErrors);
      } else {
        setIsSuccess(false);
        setMessage(TOAST_MESSAGES.NETWORK_ERROR);
        showErrorToast(TOAST_MESSAGES.NETWORK_ERROR);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#CAF0F8]/30 px-4 py-10">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex justify-center">
          {/* <BrandLogo href={ROUTES.HOME} /> */}
          {/*
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2.5 font-semibold"
          >
            <Image
              src="/logo.png"
              alt="Daymark"
              width={44}
              height={44}
              className="h-11 w-11 rounded-md object-contain"
            />
            <span className="text-xl font-bold text-[#03045E]">Daymark</span>
          </Link>
          */}
          <Logo href={ROUTES.HOME} />
        </div>

        <div className="rounded-lg border border-[#ADE8F4] bg-white p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#03045E]">
              Create your account
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Start tracking your daily tasks with Daymark.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Full Name <span className="text-red-600">*</span>
              </label>
              <Input
                type="text"
                variant="primary"
                placeholder="Aarav Sharma"
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={loading}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Email Address <span className="text-red-600">*</span>
              </label>
              <Input
                type="email"
                variant="primary"
                placeholder="aarav@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={loading}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Password <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  variant="password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={loading}
                />
                <Button
                  variant="passwordToggle"
                  onClick={() => setShowPassword(!showPassword)}
                  ariaLabel={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <VisibilityOffIcon fontSize="small" />
                  ) : (
                    <VisibilityIcon fontSize="small" />
                  )}
                </Button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                Confirm Password <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  variant="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  disabled={loading}
                />
                <Button
                  variant="passwordToggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  ariaLabel={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <VisibilityOffIcon fontSize="small" />
                  ) : (
                    <VisibilityIcon fontSize="small" />
                  )}
                </Button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          {message && (
            <p
              className={`mt-4 text-center text-sm ${
                isSuccess ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href={ROUTES.LOGIN}
              className="font-semibold text-[#0077B6] hover:text-[#023E8A]"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
