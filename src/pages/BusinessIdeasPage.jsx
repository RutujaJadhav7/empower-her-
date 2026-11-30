import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  speakText,
  stopSpeaking,
  loadVoices
} from "../services/voiceService";

const businesses = [
  {
    icon: "🧵",
    titleKey: "tailoringBusiness",
    descriptionKey: "tailoringBusinessDescription"
  },
  {
    icon: "🍱",
    titleKey: "tiffinService",
    descriptionKey: "tiffinServiceDescription"
  },
  {
    icon: "🥒",
    titleKey: "pickleMaking",
    descriptionKey: "pickleMakingDescription"
  },
  {
    icon: "🐄",
    titleKey: "dairyBusiness",
    descriptionKey: "dairyBusinessDescription"
  },
  {
    icon: "🎨",
    titleKey: "handicrafts",
    descriptionKey: "handicraftsDescription"
  },
  {
    icon: "🌱",
    titleKey: "kitchenGarden",
    descriptionKey: "kitchenGardenDescription"
  }
];

export default function BusinessIdeasPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const language =
    localStorage.getItem("selectedLanguage") ||
    i18n.language ||
    "en";

  useEffect(() => {
    loadVoices();
  }, []);

  const handleListen = (title, description) => {
    const text = `${title}. ${description}`;

    stopSpeaking();

    // Give the browser a moment to load the selected voice
    setTimeout(() => {
      speakText(
        text,
        language,
        {
          onStart: () => {
            console.log(
              `Started speaking in language: ${language}`
            );
          },

          onEnd: () => {
            console.log("Speech finished");
          },

          onError: (error) => {
            console.error(
              "Speech error:",
              error
            );
          }
        }
      );
    }, 200);
  };

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        .business-page {
          min-height: 100vh;
          background: #fff8f1;
          color: #172033;
        }

        /* HEADER */

        .business-page-banner {
          background: #c8145a;
          color: white;
          padding: 45px 6% 50px;
        }

        .business-page-banner-inner {
          max-width: 1200px;
          margin: auto;
        }

        .business-back-button {
          border: none;
          background: transparent;
          color: white;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          padding: 8px 0;
          margin-bottom: 25px;
        }

        .business-page-banner h1 {
          margin: 0 0 12px;
          font-size: 42px;
          font-weight: 700;
          line-height: 1.25;
        }

        .business-page-banner p {
          margin: 0;
          font-size: 20px;
          line-height: 1.6;
          opacity: 0.95;
        }

        /* CONTENT */

        .business-content {
          max-width: 1200px;
          margin: auto;
          padding: 45px 30px 65px;
        }

        .business-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        /* CARD */

        .business-card {
          background: white;
          border: 1px solid #f1d5e1;
          border-radius: 24px;
          padding: 30px 25px;
          min-height: 330px;

          display: flex;
          flex-direction: column;
          align-items: flex-start;

          box-shadow:
            0 5px 15px rgba(0, 0, 0, 0.06);

          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .business-card:hover {
          transform: translateY(-5px);

          box-shadow:
            0 12px 25px rgba(0, 0, 0, 0.10);
        }

        /* ICON */

        .business-icon {
          width: 75px;
          height: 75px;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #fff0f6;
          border-radius: 20px;

          font-size: 42px;

          margin-bottom: 20px;
        }

        /* TITLE */

        .business-card h2 {
          margin: 0 0 12px;

          color: #172033;

          font-size: 23px;
          font-weight: 700;

          line-height: 1.3;
        }

        /* DESCRIPTION */

        .business-card p {
          margin: 0 0 22px;

          color: #58708b;

          font-size: 16px;
          line-height: 1.6;

          flex: 1;
        }

        /* VOICE BUTTON */

        .business-listen-button {
          border: none;

          background: #c8145a;
          color: white;

          border-radius: 14px;

          padding: 13px 22px;

          font-size: 16px;
          font-weight: 600;

          cursor: pointer;

          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .business-listen-button:hover {
          background: #a90f4c;
          transform: translateY(-2px);
        }

        .business-listen-button:active {
          transform: scale(0.98);
        }

        /* TABLET */

        @media (max-width: 950px) {

          .business-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .business-page-banner h1 {
            font-size: 36px;
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .business-page-banner {
            padding: 30px 20px 35px;
          }

          .business-page-banner h1 {
            font-size: 30px;
          }

          .business-page-banner p {
            font-size: 17px;
          }

          .business-content {
            padding: 30px 18px 45px;
          }

          .business-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .business-card {
            min-height: auto;
            padding: 25px 22px;
          }

          .business-icon {
            width: 65px;
            height: 65px;
            font-size: 36px;
          }

          .business-card h2 {
            font-size: 21px;
          }

          .business-card p {
            font-size: 15px;
          }

          .business-listen-button {
            width: 100%;
            padding: 14px;
          }

        }

      `}</style>

      <div className="business-page">

        {/* HEADER */}

        <div className="business-page-banner">

          <div className="business-page-banner-inner">

            <button
              className="business-back-button"
              onClick={() => navigate("/home")}
            >
              ← {t("back")}
            </button>

            <h1>
              💼 {t("businessIdeasTitle")}
            </h1>

            <p>
              {t("businessIdeasIntro")}
            </p>

          </div>

        </div>

        {/* BUSINESS CARDS */}

        <div className="business-content">

          <div className="business-grid">

            {businesses.map(
              (business, index) => {

                const title =
                  t(business.titleKey);

                const description =
                  t(
                    business.descriptionKey
                  );

                return (
                  <div
                    className="business-card"
                    key={index}
                  >

                    <div className="business-icon">
                      {business.icon}
                    </div>

                    <h2>
                      {title}
                    </h2>

                    <p>
                      {description}
                    </p>

                    <button
                      type="button"
                      className="business-listen-button"
                      onClick={() =>
                        handleListen(
                          title,
                          description
                        )
                      }
                    >
                      🔊 {t("listen")}
                    </button>

                  </div>
                );
              }
            )}

          </div>

        </div>

      </div>
    </>
  );
}