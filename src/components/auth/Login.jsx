import { useState } from "react";
import { validateLogin } from "../../data";

export default function Login({ setTeacher }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    console.log("Attempting login with:", username, password);
    const teacher = validateLogin(username, password);
    console.log("Login result:", teacher);
    console.log("Teacher data:", teacher ? JSON.stringify(teacher, null, 2) : "null");
    if (teacher) {
      setTeacher(teacher);
      setError("");
    } else {
      setError("Invalid username or password");
    }
  };

  const containerStyle = {
    fontFamily: "'Inter', 'Roboto', 'Open Sans', sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    padding: "20px"
  };

  const cardStyle = {
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    padding: "40px",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center"
  };

  const headerStyle = {
    marginBottom: "40px"
  };

  const logoStyle = {
    width: "80px",
    height: "80px",
    margin: "0 auto 20px",
    background: "#00A9C1",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    color: "white"
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "700",
    color: "#00A9C1",
    margin: "0",
    letterSpacing: "2px",
    textTransform: "uppercase"
  };

  const formGroupStyle = {
    marginBottom: "25px",
    textAlign: "left"
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "8px"
  };

  const inputContainerStyle = {
    position: "relative",
    display: "flex",
    alignItems: "center"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 40px 12px 0",
    border: "none",
    borderBottom: "2px solid #e1e5e9",
    fontSize: "16px",
    outline: "none",
    background: "transparent",
    transition: "border-color 0.3s ease"
  };

  const iconStyle = {
    position: "absolute",
    right: "0",
    color: "#666",
    fontSize: "18px",
    cursor: "pointer"
  };

  const checkboxContainerStyle = {
    display: "flex",
    alignItems: "center",
    marginBottom: "30px"
  };

  const checkboxStyle = {
    marginRight: "10px",
    width: "16px",
    height: "16px"
  };

  const buttonStyle = {
    width: "100%",
    padding: "15px",
    background: "linear-gradient(135deg, #00C091 0%, #00A9C1 100%)",
    color: "white",
    border: "none",
    borderRadius: "50px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    marginBottom: "30px"
  };

  const footerStyle = {
    borderTop: "1px solid #e1e5e9",
    paddingTop: "20px"
  };

  const socialIconsStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "15px"
  };

  const socialIconStyle = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#f0f0f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#666",
    textDecoration: "none",
    transition: "background 0.3s ease"
  };

  const copyrightStyle = {
    fontSize: "12px",
    color: "#666",
    margin: "0"
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Header & Branding */}
        <div style={headerStyle}>
          <div style={logoStyle}>
            📚
          </div>
          <h1 style={titleStyle}>LECTURER PORTAL</h1>
        </div>

        {/* Login Form */}
        <div>
          {/* Lecturer ID Field */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Lecturer ID</label>
            <div style={inputContainerStyle}>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                style={inputStyle}
                placeholder="Enter your lecturer ID"
              />
              <span style={iconStyle}>👤</span>
            </div>
          </div>

          {/* Passcode Field */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Passcode</label>
            <div style={inputContainerStyle}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={inputStyle}
                placeholder="Enter your passcode"
              />
              <span
                style={iconStyle}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          {/* Remember Checkbox */}
          <div style={checkboxContainerStyle}>
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
              style={checkboxStyle}
            />
            <label htmlFor="remember" style={{ fontSize: "14px", color: "#666" }}>
              Remember
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              color: "#e74c3c",
              fontSize: "14px",
              marginBottom: "20px",
              padding: "10px",
              background: "#fdf2f2",
              borderRadius: "5px",
              border: "1px solid #f5c6cb"
            }}>
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            style={buttonStyle}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 10px 20px rgba(0,192,145,0.3)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            Login
          </button>
        </div>

        {/* Footer & Socials */}
        <div style={footerStyle}>
          <div style={socialIconsStyle}>
            <a href="#" style={socialIconStyle}>𝕏</a>
            <a href="#" style={socialIconStyle}>📘</a>
            <a href="#" style={socialIconStyle}>📷</a>
            <a href="#" style={socialIconStyle}>💼</a>
          </div>
          <p style={copyrightStyle}>© All rights reserved 2026</p>
        </div>
      </div>
    </div>
  );
}
