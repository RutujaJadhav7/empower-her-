import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const currentLanguage =
    localStorage.getItem("selectedLanguage") || "en";

  const languageNames = {
    en: "English",
    kn: "ಕನ್ನಡ",
    hi: "हिन्दी",
    mr: "मराठी"
  };

  const goToLanguage = () => {
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("isRegistered");
    navigate("/login", { replace: true });
  };

  const exploreCards = [
    {
      icon: "📚",
      title: t("learn"),
      description: t("learnDescription"),
      path: "/learning"
    },
    {
      icon: "💼",
      title: t("businessIdeas"),
      description: t("businessDescription"),
      path: "/business"
    },
    {
      icon: "🏛️",
      title: t("governmentSchemes"),
      description: t("schemesDescription"),
      path: "/schemes"
    },
    {
      icon: "⚖️",
      title: t("womensRights"),
      description: t("rightsDescription"),
      path: "/rights"
    }
  ];

  const quickHelp = [
    {
      icon: "🔊",
      title:
        currentLanguage === "kn"
          ? "ಓದಿ ಕೇಳಿ"
          : currentLanguage === "hi"
          ? "पढ़कर सुनें"
          : currentLanguage === "mr"
          ? "मोठ्याने ऐका"
          : "Read Aloud"
    },
    {
      icon: "🎥",
      title:
        currentLanguage === "kn"
          ? "ವೀಡಿಯೊಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
          : currentLanguage === "hi"
          ? "वीडियो देखें"
          : currentLanguage === "mr"
          ? "व्हिडिओ पहा"
          : "Watch Videos"
    },
    {
      icon: "📞",
      title:
        currentLanguage === "kn"
          ? "ಸಹಾಯ ಪಡೆಯಿರಿ"
          : currentLanguage === "hi"
          ? "मदद पाएं"
          : currentLanguage === "mr"
          ? "मदत मिळवा"
          : "Get Help"
    },
    {
      icon: "❤️",
      title:
        currentLanguage === "kn"
          ? "ನನ್ನ ಸಹಾಯ"
          : currentLanguage === "hi"
          ? "मेरा समर्थन"
          : currentLanguage === "mr"
          ? "माझे समर्थन"
          : "My Support"
    }
  ];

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
          color: #172033;
        }

        .home-page {
          min-height: 100vh;
          background: #fff8f1;
        }

        /* HEADER */

        .home-header {
          background: #c8145a;
          color: white;
          padding: 22px 6%;
        }

        .home-header-inner {
          max-width: 1200px;
          margin: auto;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .brand-logo {
          width: 55px;
          height: 55px;

          border-radius: 50%;

          background: white;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 30px;
        }

        .brand-name {
          margin: 0;

          font-size: 26px;
          font-weight: 600;
        }

        .brand-tagline {
          margin: 4px 0 0;

          font-size: 14px;

          opacity: 0.9;
        }

        .language-button {
          border: 2px solid white;

          background: transparent;

          color: white;

          border-radius: 25px;

          padding: 11px 20px;

          font-size: 16px;

          font-weight: bold;

          cursor: pointer;

          transition: 0.2s;
        }

        .language-button:hover {
          background: white;
          color: #c8145a;
        }

        /* MAIN */

        .home-container {
          max-width: 1200px;

          margin: auto;

          padding: 45px 30px 60px;
        }

        /* WELCOME */

        .welcome-section {
          margin-bottom: 35px;
        }

        .welcome-section h1 {
          margin: 0 0 12px;

          color: #172033;

          font-size: 38px;

          font-weight: 600;
        }

        .welcome-section h1 span {
          color: #c8145a;
        }

        .welcome-section p {
          margin: 7px 0;

          color: #58708b;

          font-size: 20px;

          line-height: 1.5;
        }

        /* VOICE CARD */

        .voice-card {
          background: linear-gradient(
            135deg,
            #c8145a,
            #e52a73
          );

          color: white;

          border-radius: 28px;

          padding: 32px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 25px;

          margin-bottom: 45px;

          box-shadow:
            0 10px 30px
            rgba(200, 20, 90, 0.20);
        }

        .voice-card-content {
          display: flex;

          align-items: center;

          gap: 20px;
        }

        .voice-card-icon {
          width: 70px;
          height: 70px;

          border-radius: 20px;

          background: rgba(255,255,255,0.18);

          display: flex;

          justify-content: center;
          align-items: center;

          font-size: 38px;

          flex-shrink: 0;
        }

        .voice-card h2 {
          margin: 0 0 7px;

          font-size: 27px;
        }

        .voice-card p {
          margin: 0;

          font-size: 17px;

          opacity: 0.95;
        }

        .voice-card-button {
          border: none;

          background: white;

          color: #c8145a;

          border-radius: 15px;

          padding: 17px 25px;

          font-size: 18px;

          font-weight: bold;

          cursor: pointer;

          white-space: nowrap;

          transition: 0.2s;
        }

        .voice-card-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 5px 15px
            rgba(0,0,0,0.15);
        }

        /* SECTION TITLE */

        .section-title {
          margin: 0 0 25px;

          font-size: 28px;

          color: #172033;
        }

        /* EXPLORE GRID */

        .explore-grid {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 22px;

          margin-bottom: 50px;
        }

        .explore-card {
          background: white;

          border: 1px solid #f4d4e2;

          border-radius: 24px;

          padding: 28px 22px;

          cursor: pointer;

          box-shadow:
            0 4px 12px
            rgba(0,0,0,0.05);

          transition:
            transform 0.2s,
            box-shadow 0.2s;
        }

        .explore-card:hover {
          transform: translateY(-5px);

          box-shadow:
            0 10px 22px
            rgba(0,0,0,0.09);
        }

        .explore-icon {
          font-size: 48px;

          margin-bottom: 18px;
        }

        .explore-card h3 {
          margin: 0 0 10px;

          color: #172033;

          font-size: 21px;
        }

        .explore-card p {
          margin: 0 0 18px;

          color: #58708b;

          font-size: 16px;

          line-height: 1.45;

          min-height: 46px;
        }

        .open-link {
          color: #c8145a;

          font-size: 16px;

          font-weight: bold;
        }

        /* QUICK HELP */

        .quick-grid {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 18px;
        }

        .quick-card {
          background: white;

          border: 1px solid #f4d4e2;

          border-radius: 20px;

          padding: 20px;

          text-align: center;

          cursor: pointer;

          transition: 0.2s;
        }

        .quick-card:hover {
          background: #fff0f6;

          transform: translateY(-3px);
        }

        .quick-icon {
          font-size: 32px;

          margin-bottom: 10px;
        }

        .quick-card span {
          display: block;

          color: #435a73;

          font-size: 16px;

          font-weight: 600;
        }

        /* FOOTER */

        .home-footer {
          text-align: center;

          padding: 25px;

          border-top: 1px solid #f2dce5;

          color: #71849a;
        }

        .footer-message {
          margin: 0 0 8px;

          color: #c8145a;

          font-size: 18px;

          font-weight: 500;
        }

        .footer-name {
          margin: 0;

          font-size: 14px;
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .explore-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .quick-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .home-header {
            padding: 18px 20px;
          }

          .home-header-inner {
            align-items: flex-start;
          }

          .brand-name {
            font-size: 21px;
          }

          .brand-logo {
            width: 45px;
            height: 45px;

            font-size: 25px;
          }

          .language-button {
            padding: 9px 13px;

            font-size: 14px;
          }

          .home-container {
            padding: 30px 18px 45px;
          }

          .welcome-section h1 {
            font-size: 30px;
          }

          .welcome-section p {
            font-size: 17px;
          }

          .voice-card {
            flex-direction: column;

            align-items: stretch;

            padding: 25px;
          }

          .voice-card-content {
            align-items: flex-start;
          }

          .voice-card h2 {
            font-size: 23px;
          }

          .voice-card-button {
            width: 100%;
          }

          .explore-grid {
            grid-template-columns: 1fr;
          }

          .quick-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .section-title {
            font-size: 25px;
          }

        }

      `}</style>

      <div className="home-page">

        {/* HEADER */}

        <header className="home-header">

          <div className="home-header-inner">

            <div className="brand-section">

              <div className="brand-logo">
                🌸
              </div>

              <div>

                <h2 className="brand-name">
                  {t("appName")}
                </h2>

                <p className="brand-tagline">
                  {t("tagline")}
                </p>

              </div>

            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="language-button"
                onClick={goToLanguage}
              >
                🌐{" "}
                {languageNames[currentLanguage]}
              </button>

              <button
                className="language-button"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </div>

          </div>

        </header>

        {/* MAIN */}

        <main className="home-container">

          {/* WELCOME */}

          <section className="welcome-section">

            <h1>
              {currentLanguage === "kn"
                ? "ನಮಸ್ಕಾರ!"
                : currentLanguage === "hi"
                ? "नमस्ते!"
                : currentLanguage === "mr"
                ? "नमस्कार!"
                : "Hello!"}{" "}
              <span>👋</span>
            </h1>

            <p>
              {currentLanguage === "kn"
                ? "ಇಂದು ನೀವು ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?"
                : currentLanguage === "hi"
                ? "आज आप क्या करना चाहती हैं?"
                : currentLanguage === "mr"
                ? "आज तुम्हाला काय करायचे आहे?"
                : "What would you like to do today?"}
            </p>

            <p>
              {currentLanguage === "kn"
                ? "ನೀವು ಟ್ಯಾಪ್ ಮಾಡಬಹುದು, ಕೇಳಬಹುದು, ವೀಕ್ಷಿಸಬಹುದು ಅಥವಾ ಮಾತನಾಡಬಹುದು."
                : currentLanguage === "hi"
                ? "आप टैप, सुन, देख या बोल सकती हैं।"
                : currentLanguage === "mr"
                ? "तुम्ही टॅप करू शकता, ऐकू शकता, पाहू शकता किंवा बोलू शकता."
                : "You can tap, listen, watch or speak."}
            </p>

          </section>

          {/* VOICE ASSISTANT */}

          <section className="voice-card">

            <div className="voice-card-content">

              <div className="voice-card-icon">
                🎤
              </div>

              <div>

                <h2>
                  {t("askVoiceAssistant")}
                </h2>

                <p>
                  {currentLanguage === "kn"
                    ? "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಮಾತನಾಡಿ"
                    : currentLanguage === "hi"
                    ? "अपनी भाषा में टैप करें और बोलें"
                    : currentLanguage === "mr"
                    ? "तुमच्या भाषेत टॅप करा आणि बोला"
                    : "Tap and speak in your language"}
                </p>

              </div>

            </div>

            <button
              className="voice-card-button"
              onClick={() =>
                navigate("/voice")
              }
            >
              🎤{" "}
              {currentLanguage === "kn"
                ? "ಮಾತನಾಡಿ"
                : currentLanguage === "hi"
                ? "बोलें"
                : currentLanguage === "mr"
                ? "बोला"
                : "Speak"}
            </button>

          </section>

          {/* EXPLORE */}

          <section>

            <h2 className="section-title">
              {currentLanguage === "kn"
                ? "ಅನ್ವೇಷಿಸಿ"
                : currentLanguage === "hi"
                ? "देखें"
                : currentLanguage === "mr"
                ? "पहा"
                : "Explore"}
            </h2>

            <div className="explore-grid">

              {exploreCards.map((card) => (

                <div
                  key={card.path}
                  className="explore-card"
                  onClick={() =>
                    navigate(card.path)
                  }
                >

                  <div className="explore-icon">
                    {card.icon}
                  </div>

                  <h3>
                    {card.title}
                  </h3>

                  <p>
                    {card.description}
                  </p>

                  <span className="open-link">
                    {currentLanguage === "kn"
                      ? "ತೆರೆಯಿರಿ →"
                      : currentLanguage === "hi"
                      ? "खोलें →"
                      : currentLanguage === "mr"
                      ? "उघडा →"
                      : "Open →"}
                  </span>

                </div>

              ))}

            </div>

          </section>

          {/* QUICK HELP */}

          <section>

            <h2 className="section-title">
              {currentLanguage === "kn"
                ? "ತ್ವರಿತ ಸಹಾಯ"
                : currentLanguage === "hi"
                ? "त्वरित सहायता"
                : currentLanguage === "mr"
                ? "त्वरित मदत"
                : "Quick Help"}
            </h2>

            <div className="quick-grid">

              {quickHelp.map((item) => (

                <div
                  className="quick-card"
                  key={item.title}
                  onClick={() =>
                    navigate("/voice")
                  }
                >

                  <div className="quick-icon">
                    {item.icon}
                  </div>

                  <span>
                    {item.title}
                  </span>

                </div>

              ))}

            </div>

          </section>

        </main>

        {/* FOOTER */}

        <footer className="home-footer">

          <p className="footer-message">
            🌸{" "}
            {currentLanguage === "kn"
              ? "ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಆಯ್ಕೆಗಳು. ನಿಮ್ಮ ಭವಿಷ್ಯ."
              : currentLanguage === "hi"
              ? "आपकी आवाज़। आपकी पसंद। आपका भविष्य।"
              : currentLanguage === "mr"
              ? "तुमचा आवाज. तुमच्या निवडी. तुमचे भविष्य."
              : "Your voice. Your choices. Your future."}
          </p>

          <p className="footer-name">
            {t("appName")}
          </p>

        </footer>

      </div>
    </>
  );
}

export default HomePage;