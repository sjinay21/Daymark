"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import DashboardNavbar from "@/components/layout/DashboardNavbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
// import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Loader from "@/components/ui/Loader";
import {
  showErrorToast,
  showSuccessToast,
  TOAST_MESSAGES,
} from "@/components/ui/Toast";
import {
  updateEmailSchema,
  updateNameSchema,
  updatePasswordSchema,
} from "@/components/schema/validation";
import { ROUTES, useAppNavigation } from "@/hooks/useNavigation";
/*
import { MOCK_USER } from "@/lib/mockData";
import { clearAuthSession } from "@/services/authService";
*/
import {
  getCurrentUser,
  logoutUser as logoutUserRequest,
  updateProfile,
  updatePassword,
} from "@/services/authService";

export default function SettingsPage() {
  const { goToLogin } = useAppNavigation();

  /*
  const [user, setUser] = useState(MOCK_USER);

  // Name form state
  const [name, setName] = useState(MOCK_USER.name);
  const [nameErrors, setNameErrors] = useState({});
  const [nameMessage, setNameMessage] = useState("");
  const [nameSuccess, setNameSuccess] = useState(false);

  // Email form state
  const [email, setEmail] = useState(MOCK_USER.email);
  const [emailErrors, setEmailErrors] = useState({});
  const [emailMessage, setEmailMessage] = useState("");
  const [emailSuccess, setEmailSuccess] = useState(false);
  */

  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Name form state
  const [name, setName] = useState("");
  const [nameErrors, setNameErrors] = useState({});
  const [nameMessage, setNameMessage] = useState("");
  const [nameSuccess, setNameSuccess] = useState(false);
  const [savingName, setSavingName] = useState(false);

  // Email form state
  const [email, setEmail] = useState("");
  const [emailErrors, setEmailErrors] = useState({});
  const [emailMessage, setEmailMessage] = useState("");
  const [emailSuccess, setEmailSuccess] = useState(false);
  const [savingEmail, setSavingEmail] = useState(false);

  // Password form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    async function loadUserSession() {
      try {
        const response = await getCurrentUser();
        const result = await response.json().catch(() => ({}));

        if (!response.ok || !result.user) {
          goToLogin();
          return;
        }

        setUser(result.user);
        setName(result.user.name || "");
        setEmail(result.user.email || "");
        setCheckingAuth(false);
      } catch (error) {
        goToLogin();
      }
    }

    loadUserSession();
  }, []);

  /*
  // OLD PREVIEW HANDLERS - Replaced with backend API calls in Phase 5
  async function handleUpdateName(event) {
    event.preventDefault();
    setNameMessage("");

    try {
      const validData = await updateNameSchema.validate(
        { name },
        { abortEarly: false }
      );
      setNameErrors({});
      setUser({ ...user, name: validData.name });
      setNameSuccess(true);
      setNameMessage("Name updated in preview.");
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setNameErrors(newErrors);
      } else {
        setNameSuccess(false);
        setNameMessage("Something went wrong");
      }
    }
  }

  async function handleUpdateEmail(event) {
    event.preventDefault();
    setEmailMessage("");

    try {
      const validData = await updateEmailSchema.validate(
        { email },
        { abortEarly: false }
      );
      setEmailErrors({});
      setUser({ ...user, email: validData.email });
      setEmailSuccess(true);
      setEmailMessage("Email updated in preview.");
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setEmailErrors(newErrors);
      } else {
        setEmailSuccess(false);
        setEmailMessage("Something went wrong");
      }
    }
  }

  async function handleUpdatePassword(event) {
    event.preventDefault();
    setPasswordMessage("");

    const formData = { currentPassword, newPassword, confirmPassword };

    try {
      await updatePasswordSchema.validate(formData, { abortEarly: false });
      setPasswordErrors({});
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSuccess(true);
      setPasswordMessage("Password updated in preview.");
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setPasswordErrors(newErrors);
      } else {
        setPasswordSuccess(false);
        setPasswordMessage("Something went wrong");
      }
    }
  }

  function logoutUser() {
    clearAuthSession();
    goToLogin();
  }
  */

  async function handleUpdateName(event) {
    event.preventDefault();
    setNameMessage("");

    try {
      const validData = await updateNameSchema.validate(
        { name },
        { abortEarly: false }
      );
      setNameErrors({});
      setSavingName(true);

      const response = await updateProfile({ name: validData.name });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errMsg = result.message || TOAST_MESSAGES.PROFILE_UPDATE_ERROR;
        setNameSuccess(false);
        setNameMessage(errMsg);
        showErrorToast(errMsg);
        return;
      }

      const updatedUser = result.user || { ...user, name: validData.name };
      const successMsg = result.message || TOAST_MESSAGES.NAME_UPDATED;
      setUser(updatedUser);
      setName(updatedUser.name || validData.name);
      setNameSuccess(true);
      setNameMessage(successMsg);
      showSuccessToast(successMsg);
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setNameErrors(newErrors);
      } else {
        setNameSuccess(false);
        setNameMessage(TOAST_MESSAGES.NETWORK_ERROR);
        showErrorToast(TOAST_MESSAGES.NETWORK_ERROR);
      }
    } finally {
      setSavingName(false);
    }
  }

  async function handleUpdateEmail(event) {
    event.preventDefault();
    setEmailMessage("");

    try {
      const validData = await updateEmailSchema.validate(
        { email },
        { abortEarly: false }
      );
      setEmailErrors({});
      setSavingEmail(true);

      const response = await updateProfile({ email: validData.email });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errMsg = result.message || TOAST_MESSAGES.PROFILE_UPDATE_ERROR;
        setEmailSuccess(false);
        setEmailMessage(errMsg);
        showErrorToast(errMsg);
        return;
      }

      const updatedUser = result.user || { ...user, email: validData.email };
      const successMsg = result.message || TOAST_MESSAGES.EMAIL_UPDATED;
      setUser(updatedUser);
      setEmail(updatedUser.email || validData.email);
      setEmailSuccess(true);
      setEmailMessage(successMsg);
      showSuccessToast(successMsg);
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setEmailErrors(newErrors);
      } else {
        setEmailSuccess(false);
        setEmailMessage(TOAST_MESSAGES.NETWORK_ERROR);
        showErrorToast(TOAST_MESSAGES.NETWORK_ERROR);
      }
    } finally {
      setSavingEmail(false);
    }
  }

  async function handleUpdatePassword(event) {
    event.preventDefault();
    setPasswordMessage("");

    const formData = { currentPassword, newPassword, confirmPassword };

    try {
      await updatePasswordSchema.validate(formData, { abortEarly: false });
      setPasswordErrors({});
      setSavingPassword(true);

      const response = await updatePassword({
        currentPassword,
        newPassword,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errMsg = result.message || "Failed to update password.";
        setPasswordSuccess(false);
        setPasswordMessage(errMsg);
        showErrorToast(errMsg);
        return;
      }

      const successMsg = result.message || TOAST_MESSAGES.PASSWORD_UPDATED;
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSuccess(true);
      setPasswordMessage(successMsg);
      showSuccessToast(successMsg);
    } catch (error) {
      if (error.inner) {
        const newErrors = {};
        for (let i = 0; i < error.inner.length; i++) {
          const err = error.inner[i];
          if (!newErrors[err.path]) {
            newErrors[err.path] = err.message;
          }
        }
        setPasswordErrors(newErrors);
      } else {
        setPasswordSuccess(false);
        setPasswordMessage(TOAST_MESSAGES.NETWORK_ERROR);
        showErrorToast(TOAST_MESSAGES.NETWORK_ERROR);
      }
    } finally {
      setSavingPassword(false);
    }
  }

  async function logoutUser() {
    try {
      await logoutUserRequest();
      showSuccessToast(TOAST_MESSAGES.LOGOUT_SUCCESS);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      goToLogin();
    }
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        {/* <LoadingSpinner message="Loading account settings..." /> */}
        {/* <Loader message="Loading account settings..." /> */}
        <Loader message="Loading settings..." />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-gray-50">
      <div>
        <DashboardNavbar
          user={user}
          activeRoute={ROUTES.SETTINGS}
          onLogout={logoutUser}
        />

        <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-[#03045E]">
                Account Settings
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Update your profile name, email address, and account password.
              </p>
            </div>
            <Link
              href={ROUTES.DASHBOARD}
              className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-[#03045E] hover:bg-[#CAF0F8]"
            >
              &larr; Back to Dashboard
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Update Name */}
            <section className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="text-base font-semibold text-[#03045E]">
                Change Name
              </h2>
              <p className="mt-1 text-xs text-gray-600">
                Update the display name shown in your dashboard.
              </p>

              <form
                onSubmit={handleUpdateName}
                className="mt-4 space-y-4"
                noValidate
              >
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="text"
                    variant="primary"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                  />
                  {nameErrors.name && (
                    <p className="mt-1 text-xs text-red-600">
                      {nameErrors.name}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="add" disabled={savingName}>
                  {savingName ? "Saving..." : "Save Name"}
                </Button>

                {nameMessage && (
                  <p
                    className={`text-sm ${
                      nameSuccess ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {nameMessage}
                  </p>
                )}
              </form>
            </section>

            {/* Update Email */}
            <section className="rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="text-base font-semibold text-[#03045E]">
                Change Email
              </h2>
              <p className="mt-1 text-xs text-gray-600">
                Update the email address associated with your account.
              </p>

              <form
                onSubmit={handleUpdateEmail}
                className="mt-4 space-y-4"
                noValidate
              >
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="email"
                    variant="primary"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                  />
                  {emailErrors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {emailErrors.email}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="add" disabled={savingEmail}>
                  {savingEmail ? "Saving..." : "Save Email"}
                </Button>

                {emailMessage && (
                  <p
                    className={`text-sm ${
                      emailSuccess ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {emailMessage}
                  </p>
                )}
              </form>
            </section>
          </div>

          {/* Update Password */}
          <section className="rounded-lg border border-gray-200 bg-white p-6">
            <h2 className="text-base font-semibold text-[#03045E]">
              Change Password
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              Use at least 6 characters for your new password.
            </p>

            <form
              onSubmit={handleUpdatePassword}
              className="mt-4 space-y-4"
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                    Current Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      type={showCurrentPassword ? "text" : "password"}
                      variant="password"
                      value={currentPassword}
                      onChange={(event) =>
                        setCurrentPassword(event.target.value)
                      }
                      placeholder="Current password"
                    />
                    <Button
                      variant="passwordToggle"
                      onClick={() =>
                        setShowCurrentPassword(!showCurrentPassword)
                      }
                      ariaLabel={
                        showCurrentPassword
                          ? "Hide current password"
                          : "Show current password"
                      }
                    >
                      {showCurrentPassword ? (
                        <VisibilityOffIcon fontSize="small" />
                      ) : (
                        <VisibilityIcon fontSize="small" />
                      )}
                    </Button>
                  </div>
                  {passwordErrors.currentPassword && (
                    <p className="mt-1 text-xs text-red-600">
                      {passwordErrors.currentPassword}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                    New Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      type={showNewPassword ? "text" : "password"}
                      variant="password"
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      placeholder="New password"
                    />
                    <Button
                      variant="passwordToggle"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      ariaLabel={
                        showNewPassword
                          ? "Hide new password"
                          : "Show new password"
                      }
                    >
                      {showNewPassword ? (
                        <VisibilityOffIcon fontSize="small" />
                      ) : (
                        <VisibilityIcon fontSize="small" />
                      )}
                    </Button>
                  </div>
                  {passwordErrors.newPassword && (
                    <p className="mt-1 text-xs text-red-600">
                      {passwordErrors.newPassword}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#03045E]">
                    Confirm New Password <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      variant="password"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      placeholder="Confirm password"
                    />
                    <Button
                      variant="passwordToggle"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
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
                  {passwordErrors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-600">
                      {passwordErrors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              <Button type="submit" variant="add" disabled={savingPassword}>
                {savingPassword ? "Updating..." : "Update Password"}
              </Button>

              {passwordMessage && (
                <p
                  className={`text-sm ${
                    passwordSuccess ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {passwordMessage}
                </p>
              )}
            </form>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
