
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function RegisterPage() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const language = i18n.language?.substring(0, 2) || "en";

  // Protect the registration page
  useEffect(() => {
    if (localStorage.getItem("isRegistered") === "true") {
      navigate("/home", { replace: true });
      return;
    }

    if (
      localStorage.getItem("onboardingTutorialCompleted") !== "true"
    ) {
      navigate("/tutorial", { replace: true });
    }
  }, [navigate]);

  const content = {
    en: {
      title: "Create Your Account",
      subtitle: "Join EmpowerHer Connect and start your journey.",
      username: "Choose Username",
      password: "Create Password",
      confirm: "Confirm Password",
      usernamePlaceholder: "Enter your username",
      passwordPlaceholder: "Enter your password",
      confirmPlaceholder: "Re-enter your password",
      show: "Show Password",
      hide: "Hide Password",
      button: "Create Account",
      loading: "Creating Account...",
      loginText: "Already have an account?",
      login: "Login",
      errorUsername: "Username must contain at least 3 characters.",
      errorPassword: "Password must contain at least 8 characters.",
      errorConfirm: "Passwords do not match.",
      duplicate: "This username is already taken. Please choose another.",
      serverError: "Unable to register. Please try again.",
      success: "Account created successfully!",
      note: "Keep your password private. Never share it with anyone."
    },

    kn: {
      title: "ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ",
      subtitle: "ಎಂಪವರ್‌ಹರ್ ಕನೆಕ್ಟ್‌ಗೆ ಸೇರಿ.",
      username: "ಬಳಕೆದಾರರ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      password: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      confirm: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
      usernamePlaceholder: "ನಿಮ್ಮ ಬಳಕೆದಾರರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      passwordPlaceholder: "ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      confirmPlaceholder: "ಮತ್ತೆ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      show: "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ",
      hide: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ",
      button: "ಖಾತೆ ರಚಿಸಿ",
      loading: "ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...",
      loginText: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
      login: "ಲಾಗಿನ್",
      errorUsername: "ಬಳಕೆದಾರರ ಹೆಸರು ಕನಿಷ್ಠ 3 ಅಕ್ಷರಗಳಿರಬೇಕು.",
      errorPassword: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಿರಬೇಕು.",
      errorConfirm: "ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
      duplicate: "ಈ ಬಳಕೆದಾರರ ಹೆಸರು ಈಗಾಗಲೇ ಬಳಕೆಯಲ್ಲಿದೆ.",
      serverError: "ನೋಂದಣಿ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      success: "ಖಾತೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ!",
      note: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
    },

    hi: {
      title: "अपना खाता बनाएँ",
      subtitle: "एम्पावरहर कनेक्ट से जुड़ें और अपनी यात्रा शुरू करें।",
      username: "उपयोगकर्ता नाम चुनें",
      password: "पासवर्ड बनाएँ",
      confirm: "पासवर्ड की पुष्टि करें",
      usernamePlaceholder: "अपना उपयोगकर्ता नाम दर्ज करें",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      confirmPlaceholder: "पासवर्ड दोबारा दर्ज करें",
      show: "पासवर्ड दिखाएँ",
      hide: "पासवर्ड छिपाएँ",
      button: "खाता बनाएँ",
      loading: "खाता बनाया जा रहा है...",
      loginText: "क्या आपका पहले से खाता है?",
      login: "लॉगिन",
      errorUsername: "उपयोगकर्ता नाम कम से कम 3 अक्षरों का होना चाहिए।",
      errorPassword: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
      errorConfirm: "दोनों पासवर्ड मेल नहीं खाते।",
      duplicate: "यह उपयोगकर्ता नाम पहले से मौजूद है।",
      serverError: "पंजीकरण नहीं हो सका। कृपया पुनः प्रयास करें।",
      success: "खाता सफलतापूर्वक बनाया गया!",
      note: "अपना पासवर्ड निजी रखें। इसे किसी के साथ साझा न करें।"
    },

    mr: {
      title: "तुमचे खाते तयार करा",
      subtitle: "एम्पॉवरहर कनेक्टमध्ये सामील व्हा.",
      username: "वापरकर्तानाव निवडा",
      password: "पासवर्ड तयार करा",
      confirm: "पासवर्डची पुष्टी करा",
      usernamePlaceholder: "तुमचे वापरकर्तानाव लिहा",
      passwordPlaceholder: "तुमचा पासवर्ड लिहा",
      confirmPlaceholder: "पासवर्ड पुन्हा लिहा",
      show: "पासवर्ड दाखवा",
      hide: "पासवर्ड लपवा",
      button: "खाते तयार करा",
      loading: "खाते तयार होत आहे...",
      loginText: "आधीपासून खाते आहे का?",
      login: "लॉगिन",
      errorUsername: "वापरकर्तानाव किमान 3 अक्षरांचे असावे.",
      errorPassword: "पासवर्ड किमान 8 अक्षरांचा असावा.",
      errorConfirm: "दोन्ही पासवर्ड जुळत नाहीत.",
      duplicate: "हे वापरकर्तानाव आधीपासून वापरात आहे.",
      serverError: "नोंदणी करता आली नाही. कृपया पुन्हा प्रयत्न करा.",
      success: "खाते यशस्वीरित्या तयार झाले!",
      note: "तुमचा पासवर्ड गुप्त ठेवा. तो कोणालाही सांगू नका."
    }
  };

  const t = content[language] || content.en;

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      localStorage.getItem("onboardingTutorialCompleted") !== "true"
    ) {
      navigate("/tutorial", { replace: true });
      return;
    }

    if (username.trim().length < 3) {
      setError(t.errorUsername);
      return;
    }

    if (password.length < 8) {
      setError(t.errorPassword);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.errorConfirm);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
            language: language
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setError(t.duplicate);
        } else {
          setError(data.message || t.serverError);
        }
        return;
      }

      // Save registration status only after backend success
      localStorage.setItem("isRegistered", "true");
      localStorage.setItem("selectedLanguage", language);

      setSuccess(t.success);

      setUsername("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/home", { replace: true });
      }, 1500);

    } catch (err) {
      console.error("Registration error:", err);
      setError(t.serverError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #fff8f5;
        }

        .register-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 35px 20px;
          background: linear-gradient(135deg, #fff8f1, #fff0f6);
        }

        .register-container {
          width: 100%;
          max-width: 650px;
          background: white;
          padding: 45px;
          border-radius: 28px;
          box-shadow: 0 10px 35px rgba(0,0,0,0.08);
          text-align: center;
        }

        .register-icon {
          font-size: 65px;
          margin-bottom: 15px;
        }

        .register-title {
          color: #c8145a;
          font-size: 34px;
          margin: 0 0 12px;
        }

        .register-subtitle {
          color: #55708f;
          font-size: 18px;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .register-form {
          text-align: left;
        }

        .register-label {
          display: block;
          font-size: 18px;
          font-weight: bold;
          color: #172033;
          margin: 20px 0 10px;
        }

        .register-input {
          width: 100%;
          padding: 16px;
          border: 2px solid #f0d4df;
          border-radius: 12px;
          font-size: 17px;
          outline: none;
        }

        .register-input:focus {
          border-color: #c8145a;
        }

        .show-password {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 15px;
          color: #55708f;
          font-size: 16px;
        }

        .show-password input {
          width: 18px;
          height: 18px;
        }

        .password-note {
          margin-top: 22px;
          padding: 15px;
          border-radius: 12px;
          background: #fff5e8;
          color: #795b25;
          line-height: 1.5;
          font-size: 15px;
        }

        .register-error {
          margin-top: 18px;
          color: #c00035;
          font-weight: bold;
          text-align: center;
        }

        .register-success {
          margin-top: 18px;
          color: #16803c;
          font-weight: bold;
          text-align: center;
        }

        .register-button {
          width: 100%;
          margin-top: 25px;
          padding: 18px;
          border: none;
          border-radius: 14px;
          background: #c8145a;
          color: white;
          font-size: 20px;
          font-weight: bold;
          cursor: pointer;
        }

        .register-button:hover {
          background: #a80f4b;
        }

        .register-button:disabled {
          background: #c78da5;
          cursor: not-allowed;
        }

        .login-link {
          margin-top: 25px;
          color: #55708f;
          font-size: 17px;
        }

        .login-link button {
          border: none;
          background: none;
          color: #c8145a;
          font-weight: bold;
          font-size: 17px;
          cursor: pointer;
          text-decoration: underline;
        }

        @media (max-width: 600px) {
          .register-container {
            padding: 28px 20px;
          }

          .register-title {
            font-size: 27px;
          }

          .register-subtitle {
            font-size: 16px;
          }
        }
      `}</style>

      <div className="register-page">
        <div className="register-container">

          <div className="register-icon">🔐</div>

          <h1 className="register-title">
            {t.title}
          </h1>

          <p className="register-subtitle">
            {t.subtitle}
          </p>

          <form className="register-form" onSubmit={handleRegister}>

            <label className="register-label">
              {t.username}
            </label>

            <input
              className="register-input"
              type="text"
              placeholder={t.usernamePlaceholder}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              minLength={3}
              required
            />

            <label className="register-label">
              {t.password}
            </label>

            <input
              className="register-input"
              type={showPassword ? "text" : "password"}
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              required
            />

            <label className="register-label">
              {t.confirm}
            </label>

            <input
              className="register-input"
              type={showPassword ? "text" : "password"}
              placeholder={t.confirmPlaceholder}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />

            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              {showPassword ? t.hide : t.show}
            </label>

            <div className="password-note">
              🔒 {t.note}
            </div>

            {error && (
              <div className="register-error">
                {error}
              </div>
            )}

            {success && (
              <div className="register-success">
                {success}
              </div>
            )}

            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              {loading ? t.loading : t.button + " →"}
            </button>

          </form>

          <div className="login-link">
            {t.loginText}{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
            >
              {t.login}
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default RegisterPage;
