import { Alert, AlertDescription } from "../../components/ui/alert";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Loader2,
  Mail,
} from "lucide-react";
import { type KeyboardEvent, useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useNavigate } from "react-router-dom";

// Validation utilities
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default function NexflightForgotPassword() {
  // Form state
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);
  const navigate = useNavigate();
  // Handle email input change
  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (error) {
      setError("");
    }
  };

  // Handle field blur for validation
  const handleBlur = (): void => {
    setTouched(true);
    if (email && !validateEmail(email)) {
      setError("Please enter a valid email address");
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    if (!email) {
      setError("Email address is required");
      return false;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = async (): Promise<void> => {
    setTouched(true);

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate checking if email exists
      const registeredEmails = [
        "admin@nexflight.com",
        "user@nexflight.com",
        "manager@nexflight.com",
      ];

      if (registeredEmails.includes(email.toLowerCase())) {
        setIsSubmitted(true);
      } else {
        throw new Error("Must be a valid account registered in the system");
      }
    } catch (error) {
      setError(
        (error as Error).message || "An error occurred. Please try again."
      );
      setError(
        (error as Error).message || "An error occurred. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter" && !isLoading && !isSubmitted) {
      handleSubmit();
    }
  };

  // Handle back to login
  const handleBackToLogin = (): void => {
    console.log("Navigate back to login");
    // In real app: router.push('/login')
    navigate("/login");
    alert("Redirecting to login page...");
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-green-100 p-4 rounded-full">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              Check Your Email
            </h2>
            <p className="text-sm text-gray-500 mb-2">
              We've sent a password reset link to
            </p>
            <p className="text-sm font-medium text-gray-700">{email}</p>
          </div>

          {/* Success Card */}
          <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-200 text-center">
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  If you don't see the email in your inbox, please check your
                  spam folder.
                </p>
              </div>

              <Button
                onClick={handleBackToLogin}
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
              </Button>

              <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">
                  Didn't receive the email?
                </p>
                <Button
                  variant="link"
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm text-blue-600 hover:text-blue-800 p-0 h-auto font-normal"
                >
                  Try again
                </Button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-xs text-gray-500">
              © 2025 NEXFLIGHT. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Icon and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full">
              <Mail className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Forgot Your Password?
          </h2>
          <p className="text-sm text-gray-500">
            Enter your email address and we'll send you a secure link to reset
            your password.
          </p>
        </div>

        {/* Reset Form */}
        <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-200">
          {/* Error Alert */}
          {error && (
            <Alert className="mb-6 border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                onBlur={handleBlur}
                onKeyPress={handleKeyPress}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                  error && touched
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-300"
                }`}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500">
                Must be a valid account registered in the system
              </p>
            </div>

            {/* Send Reset Link Button */}
            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white py-2 px-4 rounded-md transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending Reset Link...
                </div>
              ) : (
                "Send Reset Link"
              )}
            </Button>

            {/* Back to Login */}
            <div className="text-center">
              <Button
                variant="link"
                onClick={handleBackToLogin}
                disabled={isLoading}
                className="text-sm text-gray-600 hover:text-gray-800 p-0 h-auto font-normal"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Login
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">
            © 2025 NEXFLIGHT. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
