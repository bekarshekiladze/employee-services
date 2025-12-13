import { FormEvent, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

interface LoginComponentProps {
  onSuccess?: () => void;
}

export default function LoginComponent({ onSuccess }: LoginComponentProps) {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({
    username: "",
    password: "",
    submit: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {
      username: "",
      password: "",
      submit: "",
    };

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return !newErrors.username && !newErrors.password;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setErrors({ username: "", password: "", submit: "" });

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await login(
        {
          username: formData.username,
          password: formData.password,
        },
        rememberMe
      );

      if (!result) {
        setErrors((prev) => ({
          ...prev,
          submit: "Invalid username or password",
        }));
      } else {
        onSuccess?.();
      }
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        submit: "An error occurred. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Sign In</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="inputs">
            <input
              type="text"
              className="input username"
              placeholder="Username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              disabled={isSubmitting}
            />
            {errors.username && (
              <p className="error username-error" style={{ display: "block" }}>
                {errors.username}
              </p>
            )}

            <input
              type="password"
              className="input password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              disabled={isSubmitting}
            />
            {errors.password && (
              <p className="error password-error" style={{ display: "block" }}>
                {errors.password}
              </p>
            )}

            <div className="save-user">
              <input
                name="save-user"
                className="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
              />
              <small>Remember me</small>
            </div>
          </div>

          <button
            type="submit"
            className="btn login-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {errors.submit && (
          <p className="error submit-error" style={{ display: "block" }}>
            {errors.submit}
          </p>
        )}

        <div className="register">
          Don't have an account?{" "}
          <a href="/register" className="blue-text">
            Register
          </a>
        </div>
      </div>
    </div>
  );
}
