import { useState } from "react";

import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Plane,
} from "lucide-react";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

// Types
interface FormData {
  fullName: string;
  email: string;
  password: string;
  role: string;
}

interface Errors {
  fullName?: string;
  email?: string;
  password?: string;
  role?: string;
}

interface Touched {
  fullName?: boolean;
  email?: boolean;
  password?: boolean;
  role?: boolean;
}

// Validation utilities
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password: string) => {
  const hasMinLength = password.length >= 8;
  const hasCapital = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  return {
    hasMinLength,
    hasCapital,
    hasDigit,
    isValid: hasMinLength && hasCapital && hasDigit,
  };
};

const validateFullName = (name: string): boolean => {
  return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name.trim());
};

export default function SignUp() {
  // Form state
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    password: "",
    role: "",
  });

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [submitError, setSubmitError] = useState("");

  // Available roles
  const roles = [
    { value: "admin", label: "Administrator" },
    { value: "manager", label: "Manager" },
    { value: "operator", label: "Operator" },
    { value: "viewer", label: "Viewer" },
  ];

  // Handle input changes
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear field error when user starts typing
    if (errors[field]) {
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

    validateField(field, formData[field]);
  };

  // Validate individual field
  const validateField = (field: keyof FormData, value: string) => {
    let error = "";

    switch (field) {
      case "fullName":
        if (!value) {
          error = "Full name is required";
        } else if (!validateFullName(value)) {
          error = "Please enter a valid full name (letters and spaces only)";
        }
        break;
      case "email":
        if (!value) {
          error = "Email address is required";
        } else if (!validateEmail(value)) {
          error = "Must be unique and valid email address";
        }
        break;
      case "password":
        if (!value) {
          error = "Password is required";
        } else {
          const validation = validatePassword(value);
          if (!validation.isValid) {
            error = "Password must meet all requirements";
          }
        }
        break;
      case "role":
        if (!value) {
          error = "Role selection is required";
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
  const validateForm = () => {
    const fullNameValid = validateField("fullName", formData.fullName);
    const emailValid = validateField("email", formData.email);
    const passwordValid = validateField("password", formData.password);
    const roleValid = validateField("role", formData.role);

    setTouched({
      fullName: true,
      email: true,
      password: true,
      role: true,
    });

    return fullNameValid && emailValid && passwordValid && roleValid;
  };

  // Handle form submission
  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setSubmitError("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2500));

      // Simulate email uniqueness check
      const existingEmails = ["admin@nexflight.com", "existing@nexflight.com"];

      if (existingEmails.includes(formData.email.toLowerCase())) {
        throw new Error(
          "This email address is already registered in the system"
        );
      }

      console.log("Registration successful:", formData);
      alert("Registration successful! User account has been created.");

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        password: "",
        role: "",
      });
      setTouched({});
    } catch (error) {
      setSubmitError(
        (error as Error).message || "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    console.log("Cancel registration");
    alert("Returning to admin dashboard...");
  };

  // Handle back to admin dashboard
  const handleBackToDashboard = () => {
    console.log("Navigate back to admin dashboard");
    alert("Returning to admin dashboard...");
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleRegister();
    }
  };

  // Get password validation status
  const passwordValidation = validatePassword(formData.password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-900 p-2 rounded-lg mr-3">
              <Plane className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
              NEX<span className="font-light">FLIGHT</span>
            </h1>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Admin User Registration
          </h2>
          <p className="text-sm text-gray-500">
            Create new system users for your team
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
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
            {/* Full Name Field */}
            <div className="space-y-2">
              <Label
                htmlFor="fullName"
                className="text-sm font-medium text-gray-700"
              >
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                onBlur={() => handleBlur("fullName")}
                onKeyPress={handleKeyPress}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                  errors.fullName && touched.fullName
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-300"
                }`}
                disabled={isLoading}
              />
              {errors.fullName && touched.fullName && (
                <p className="text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="johndoe@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                onKeyPress={handleKeyPress}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                  errors.email && touched.email
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-300"
                }`}
                disabled={isLoading}
              />
              <p className="text-xs text-gray-500">
                Must be unique and valid email address
              </p>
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
                Password <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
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

              {/* Password Requirements */}
              {formData.password && (
                <div className="mt-2 p-3 bg-gray-50 rounded-md">
                  <p className="text-xs text-gray-600 mb-2">
                    Password requirements:
                  </p>
                  <div className="space-y-1">
                    <div
                      className={`text-xs flex items-center ${
                        passwordValidation.hasMinLength
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      <span className="mr-2">
                        {passwordValidation.hasMinLength ? "✓" : "×"}
                      </span>
                      Minimum 8 characters
                    </div>
                    <div
                      className={`text-xs flex items-center ${
                        passwordValidation.hasCapital
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      <span className="mr-2">
                        {passwordValidation.hasCapital ? "✓" : "×"}
                      </span>
                      1 capital letter
                    </div>
                    <div
                      className={`text-xs flex items-center ${
                        passwordValidation.hasDigit
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      <span className="mr-2">
                        {passwordValidation.hasDigit ? "✓" : "×"}
                      </span>
                      1 digit
                    </div>
                  </div>
                </div>
              )}

              {!formData.password && (
                <p className="text-xs text-gray-500">
                  Minimum 8 characters, 1 capital letter, 1 digit
                </p>
              )}

              {errors.password && touched.password && (
                <p className="text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Role Field */}
            <div className="space-y-2">
              <Label
                htmlFor="role"
                className="text-sm font-medium text-gray-700 flex items-center"
              >
                Role <span className="text-red-500 ml-1">*</span>
                <Info className="h-4 w-4 ml-2 text-gray-400" />
              </Label>
              <Select
                value={formData.role}
                onValueChange={(value) => handleInputChange("role", value)}
                disabled={isLoading}
              >
                <SelectTrigger
                  className={`w-full ${
                    errors.role && touched.role
                      ? "border-red-300 focus:ring-red-500"
                      : "border-gray-300"
                  }`}
                >
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role && touched.role && (
                <p className="text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.role}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
              <Button
                onClick={handleRegister}
                disabled={isLoading}
                className="flex-1 bg-blue-900 hover:bg-blue-800 text-white py-2 px-4 rounded-md transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Registering...
                  </div>
                ) : (
                  "Register"
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isLoading}
                className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Button>
            </div>

            {/* Back to Admin Dashboard */}
            <div className="text-center pt-2">
              <Button
                variant="link"
                onClick={handleBackToDashboard}
                disabled={isLoading}
                className="text-sm text-gray-600 hover:text-gray-800 p-0 h-auto font-normal"
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Admin Dashboard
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
