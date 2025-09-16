import { type ChangeEvent, type KeyboardEvent, useState } from "react";

import { AlertCircle, Eye, EyeOff, Loader2, Plane } from "lucide-react";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";
import { useNavigate } from "react-router-dom";

// Validation utilities
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
}

interface TouchedFields {
  email?: boolean;
  password?: boolean;
}

export default function NexflightLogin() {
  // Form state
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    rememberMe: false,
  });

  // UI state
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitError, setSubmitError] = useState<string>("");
  const navigate = useNavigate();
  // Handle input changes
  const handleInputChange = (
    field: keyof FormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear field error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }

    // Clear submit error
    if (submitError) {
      setSubmitError("");
    }
  };

  // Handle field blur for validation
  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));

    validateField(field, formData[field] as string);
  };

  // Validate individual field
  const validateField = (field: keyof FormData, value: string): boolean => {
    let error = "";

    switch (field) {
      case "email":
        if (!value) {
          error = "Email is required";
        } else if (!validateEmail(value)) {
          error = "Please enter a valid email address";
        }
        break;
      case "password":
        if (!value) {
          error = "Password is required";
        } else if (!validatePassword(value)) {
          error = "Password must be at least 6 characters long";
        }
        break;
      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));

    return !error;
  };

  // Validate entire form
  const validateForm = (): boolean => {
    const emailValid = validateField("email", formData.email);
    const passwordValid = validateField("password", formData.password);

    setTouched({
      email: true,
      password: true,
    });

    return emailValid && passwordValid;
  };

  // Handle form submission
  const handleSubmit = async (): Promise<void> => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setSubmitError("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate different responses for demo
      if (
        formData.email === "admin@nexflight.com" &&
        formData.password === "password123"
      ) {
        console.log("Login successful:", formData);
        // In real app: redirect to dashboard
        alert("Login successful! Redirecting to dashboard...");
      } else {
        throw new Error("Invalid email or password");
      }
    } catch (error) {
      setSubmitError(
        (error as Error).message ||
          "An error occurred during login. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-900 p-3 rounded-xl mr-3 shadow-lg">
              <Plane className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
              NEX<span className="font-light">FLIGHT</span>
            </h1>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Admin Login
          </h2>
          <p className="text-sm text-gray-500">Access your admin dashboard</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-200">
          {/* Submit Error Alert */}
          {submitError && (
            <Alert className="mb-6 border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {submitError}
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
                placeholder="example@domain.com"
                value={formData.email}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("email", e.target.value)
                }
                onBlur={() => handleBlur("email")}
                onKeyPress={handleKeyPress}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                  errors.email && touched.email
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-300"
                }`}
                disabled={isLoading}
              />
              {errors.email && touched.email && (
                <p className="text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••"
                  value={formData.password}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("password", e.target.value)
                  }
                  onBlur={() => handleBlur("password")}
                  onKeyPress={handleKeyPress}
                  className={`w-full px-3 py-2 pr-12 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    errors.password && touched.password
                      ? "border-red-300 focus:ring-red-500"
                      : "border-gray-300"
                  }`}
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
              {errors.password && touched.password && (
                <p className="text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Switch
                  id="remember"
                  checked={formData.rememberMe}
                  onCheckedChange={(checked: boolean) =>
                    handleInputChange("rememberMe", checked)
                  }
                  disabled={isLoading}
                />
                <Label
                  htmlFor="remember"
                  className="text-sm text-gray-600 cursor-pointer select-none"
                >
                  Remember Me
                </Label>
              </div>
              <Button
                variant="link"
                className="text-sm text-blue-600 hover:text-blue-800 p-0 h-auto font-normal"
                disabled={isLoading}
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </Button>
            </div>

            {/* Login Button */}
            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white py-2 px-4 rounded-md transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Signing in...
                </div>
              ) : (
                "Login"
              )}
            </Button>

            {/* Register Link */}
            <div className="text-center">
              <Button
                variant="link"
                className="text-sm text-gray-600 hover:text-gray-800 p-0 h-auto font-normal"
                disabled={isLoading}
                onClick={() => navigate("/sign-up")}
              >
                Register (Admin-only)
              </Button>
            </div>

            {/* Demo Credentials */}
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
