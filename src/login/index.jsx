import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import {
  EyeOutlined,
  EyeInvisibleOutlined,
  UserOutlined,
  LockOutlined,
  MedicineBoxOutlined,
} from "@ant-design/icons";
import "./style.css";
import { useSignIn } from "../store/hooks/auth-hook";
import { useAuthPermissionContext } from "../context/auth-context";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { mutateAsync: login, isPending: isLoading } = useSignIn();
  const { setAuthInitial } = useAuthPermissionContext();

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      message.warning("Please enter username and password");
      return;
    }

    try {
      const response = await login({
        userName: username,
        password: password,
      });

      if (response?.token) {
        localStorage.setItem("authToken", response.token);

        setAuthInitial(true);

        message.success("Login successful!");
        navigate("/home");
      }
    } catch (error) {
      const errorMessages =
        error?.data?.errorMessages || error?.errorMessages;

      if (errorMessages && typeof errorMessages === "object") {
        const errorMsg = Object.values(errorMessages).flat().join(", ");
        message.error(errorMsg);
      } else {
        const errorMsg =
          typeof error?.data === "string"
            ? error.data
            : error?.data?.message ||
              error?.message ||
              "Login failed. Please check your credentials.";

        message.error(errorMsg);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <div className="login-logo">
              <MedicineBoxOutlined />
            </div>
            <h2 className="login-title">Child Monitoring System</h2>
          </div>

          <div className="login-form">
            {/* Username */}
            <div className="input-wrapper">
              <div className="input-icon">
                <UserOutlined />
              </div>
              <input
                className="login-input"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>

            {/* Password */}
            <div className="input-wrapper">
              <div className="input-icon">
                <LockOutlined />
              </div>
              <input
                className="login-input password-input"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
              <div
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
              </div>
            </div>

            {/* Button */}
            <button
              className="login-button"
              onClick={handleLogin}
              disabled={!username || !password || isLoading}
            >
              {isLoading ? "Logging in..." : "Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;