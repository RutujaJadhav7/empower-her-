
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function LoginPage() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const language = i18n.language?.substring(0, 2) || "en";

  const translations = {
    en: {
      title: "Welcome Back!",
      subtitle: "Login to continue your journey.",
      username: "Username",
      password: "Password",
      button: "Login",
      loading: "Logging in...",
      show: "Show Password",
      hide: "Hide Password",
      error: "Invalid username or password.",
      server: "Unable to login. Please try again.",
      register: "Don't have an account? Register"
    },
    kn: {
      title: "ಮತ್ತೆ ಸ್ವಾಗತ!",
      subtitle: "ಮುಂದುವರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ.",
      username: "ಬಳಕೆದಾರರ ಹೆಸರು",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      button: "ಲಾಗಿನ್",
      loading: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
      show: "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ",
      hide: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ",
      error: "ತಪ್ಪಾದ ಬಳಕೆದಾರರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.",
      server: "ಲಾಗಿನ್ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      register: "ಖಾತೆ ಇಲ್ಲವೇ? ನೋಂದಾಯಿಸಿ"
    },
    hi: {
      title: "वापस स्वागत है!",
      subtitle: "जारी रखने के लिए लॉगिन करें।",
      username: "उपयोगकर्ता नाम",
      password: "पासवर्ड",
      button: "लॉगिन",
      loading: "लॉगिन हो रहा है...",
      show: "पासवर्ड दिखाएँ",
      hide: "पासवर्ड छिपाएँ",
      error: "गलत उपयोगकर्ता नाम या पासवर्ड।",
      server: "लॉगिन नहीं हो सका। पुनः प्रयास करें।",
      register: "खाता नहीं है? पंजीकरण करें"
    },
    mr: {
      title: "पुन्हा स्वागत आहे!",
      subtitle: "पुढे जाण्यासाठी लॉगिन करा.",
      username: "वापरकर्तानाव",
      password: "पासवर्ड",
      button: "लॉगिन",
      loading: "लॉगिन होत आहे...",
      show: "पासवर्ड दाखवा",
      hide: "पासवर्ड लपवा",
      error: "चुकीचे वापरकर्तानाव किंवा पासवर्ड.",
      server: "लॉगिन करता आले नाही. पुन्हा प्रयत्न करा.",
      register: "खाते नाही? नोंदणी करा"
    }
  };

  const t = translations[language] || translations.en;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: username.trim(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(t.error);
        return;
      }

      localStorage.setItem("isRegistered", "true");
      localStorage.setItem("selectedLanguage", data.language || language);

      navigate("/home", { replace: true });

    } catch (err) {
      console.error("Login error:", err);
      setError(t.server);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={{ fontSize: 65 }}>👩‍💻</div>

        <h1 style={styles.title}>{t.title}</h1>
        <p style={styles.subtitle}>{t.subtitle}</p>

        <form onSubmit={handleLogin}>
          <label style={styles.label}>{t.username}</label>
          <input
            style={styles.input}
            type="text"
            placeholder={t.username}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />

          <label style={styles.label}>{t.password}</label>
          <input
            style={styles.input}
            type={showPassword ? "text" : "password"}
            placeholder={t.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <label style={styles.show}>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            {showPassword ? t.hide : t.show}
          </label>

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} disabled={loading}>
            {loading ? t.loading : t.button + " →"}
          </button>
        </form>

        <button
          style={styles.register}
          onClick={() => navigate("/register")}
        >
          {t.register}
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    background: "linear-gradient(135deg,#fff8f1,#fff0f6)",
    fontFamily: "Arial"
  },
  card: {
    width: "100%",
    maxWidth: 550,
    padding: 40,
    background: "white",
    borderRadius: 25,
    boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  title: {
    color: "#c8145a",
    fontSize: 32
  },
  subtitle: {
    color: "#55708f",
    fontSize: 17,
    marginBottom: 30
  },
  label: {
    display: "block",
    textAlign: "left",
    fontWeight: "bold",
    margin: "18px 0 8px"
  },
  input: {
    width: "100%",
    padding: 16,
    border: "2px solid #f0d4df",
    borderRadius: 12,
    fontSize: 17,
    boxSizing: "border-box"
  },
  show: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    marginTop: 15,
    color: "#55708f"
  },
  button: {
    width: "100%",
    padding: 17,
    marginTop: 25,
    background: "#c8145a",
    color: "white",
    border: "none",
    borderRadius: 12,
    fontSize: 19,
    fontWeight: "bold",
    cursor: "pointer"
  },
  error: {
    color: "#c00035",
    fontWeight: "bold"
  },
  register: {
    marginTop: 25,
    background: "none",
    border: "none",
    color: "#c8145a",
    fontSize: 16,
    cursor: "pointer"
  }
};

export default LoginPage;
