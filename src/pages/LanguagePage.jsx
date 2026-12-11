
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function LanguagePage() {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();

  const [selectedLanguage, setSelectedLanguage] = useState(
    localStorage.getItem("selectedLanguage") || "en"
  );

  const languages = [
    {
      code: "kn",
      name: "ಕನ್ನಡ",
      englishName: "Kannada",
      icon: "ಕ"
    },
    {
      code: "hi",
      name: "हिन्दी",
      englishName: "Hindi",
      icon: "हि"
    },
    {
      code: "mr",
      name: "मराठी",
      englishName: "Marathi",
      icon: "म"
    },
    {
      code: "en",
      name: "English",
      englishName: "English",
      icon: "A"
    }
  ];

  useEffect(() => {
    const savedLanguage =
      localStorage.getItem("selectedLanguage");

    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  const selectLanguage = (languageCode) => {
    setSelectedLanguage(languageCode);
    i18n.changeLanguage(languageCode);

    localStorage.setItem(
      "selectedLanguage",
      languageCode
    );
  };

  const continueToTutorial = () => {
    localStorage.setItem(
      "selectedLanguage",
      selectedLanguage
    );

    i18n.changeLanguage(selectedLanguage);

    navigate("/tutorial");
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
          background: #fff8f1;
        }

        .language-page {
          min-height: 100vh;
          background: linear-gradient(
            135deg,
            #fff8f1 0%,
            #fff1f7 100%
          );
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px 20px;
        }

        .language-container {
          width: 100%;
          max-width: 850px;
          text-align: center;
        }

        .language-logo {
          width: 90px;
          height: 90px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: #c8145a;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 48px;
          box-shadow: 0 10px 30px rgba(200, 20, 90, 0.20);
        }

        .language-title {
          margin: 0;
          color: #c8145a;
          font-size: 42px;
          font-weight: 600;
        }

        .language-tagline {
          margin: 10px 0 35px;
          color: #55708f;
          font-size: 20px;
        }

        .language-card {
          background: white;
          border-radius: 30px;
          padding: 40px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.07);
        }

        .language-card h2 {
          margin: 0 0 30px;
          color: #172033;
          font-size: 28px;
          font-weight: 500;
        }

        .language-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .language-button {
          background: white;
          border: 2px solid #f0d4df;
          border-radius: 22px;
          padding: 25px 20px;
          cursor: pointer;
          transition: 0.2s;
          min-height: 140px;
        }

        .language-button:hover {
          transform: translateY(-3px);
          border-color: #c8145a;
          box-shadow: 0 7px 18px rgba(200, 20, 90, 0.10);
        }

        .language-button.selected {
          background: #fff0f6;
          border-color: #c8145a;
          box-shadow: 0 7px 20px rgba(200, 20, 90, 0.14);
        }

        .language-icon {
          width: 55px;
          height: 55px;
          margin: 0 auto 12px;
          border-radius: 50%;
          background: #fff0f6;
          color: #c8145a;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 24px;
          font-weight: bold;
        }

        .language-button.selected .language-icon {
          background: #c8145a;
          color: white;
        }

        .language-name {
          display: block;
          color: #172033;
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 5px;
        }

        .language-english-name {
          display: block;
          color: #71849a;
          font-size: 15px;
        }

        .selected-language {
          margin-top: 25px;
          padding: 15px;
          border-radius: 15px;
          background: #fff8f1;
          color: #c8145a;
          font-size: 17px;
          font-weight: bold;
        }

        .continue-button {
          width: 100%;
          margin-top: 25px;
          padding: 18px;
          border: none;
          border-radius: 15px;
          background: #c8145a;
          color: white;
          font-size: 20px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }

        .continue-button:hover {
          background: #a80f4b;
          transform: translateY(-2px);
        }

        .language-footer {
          margin-top: 25px;
          color: #71849a;
          font-size: 15px;
        }

        @media (max-width: 600px) {
          .language-page {
            padding: 20px 15px;
          }

          .language-logo {
            width: 75px;
            height: 75px;
            font-size: 40px;
          }

          .language-title {
            font-size: 31px;
          }

          .language-tagline {
            font-size: 17px;
            margin-bottom: 25px;
          }

          .language-card {
            padding: 25px 18px;
            border-radius: 25px;
          }

          .language-card h2 {
            font-size: 23px;
          }

          .language-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .language-button {
            min-height: 115px;
            padding: 18px;
          }

          .language-icon {
            width: 45px;
            height: 45px;
            font-size: 20px;
          }

          .language-name {
            font-size: 20px;
          }
        }
      `}</style>

      <div className="language-page">
        <div className="language-container">

          <div className="language-logo">
            🌸
          </div>

          <h1 className="language-title">
            {t("appName")}
          </h1>

          <p className="language-tagline">
            {t("tagline")}
          </p>

          <div className="language-card">

            <h2>
              {t("chooseLanguage")}
            </h2>

            <div className="language-grid">
              {languages.map((language) => (
                <button
                  key={language.code}
                  className={
                    selectedLanguage === language.code
                      ? "language-button selected"
                      : "language-button"
                  }
                  onClick={() => selectLanguage(language.code)}
                >
                  <div className="language-icon">
                    {language.icon}
                  </div>

                  <span className="language-name">
                    {language.name}
                  </span>

                  <span className="language-english-name">
                    {language.englishName}
                  </span>
                </button>
              ))}
            </div>

            <div className="selected-language">
              🌸{" "}
              {languages.find(
                (language) =>
                  language.code === selectedLanguage
              )?.name}
            </div>

            <button
              className="continue-button"
              onClick={continueToTutorial}
            >
              {t("continue")} →
            </button>

            <p style={{ marginTop: "18px", color: "#55708f" }}>
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                style={{
                  color: "#c8145a",
                  fontWeight: "bold",
                  cursor: "pointer",
                  textDecoration: "underline"
                }}
              >
                Login
              </span>
            </p>

          </div>

          <div className="language-footer">
            🌍 You can change your language anytime.
          </div>

        </div>
      </div>
    </>
  );
}

export default LanguagePage;
