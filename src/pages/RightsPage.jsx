import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const rights = [
  {
    icon: "⚖️",
    titleKey: "equalityRight",
    descriptionKey: "equalityDescription"
  },
  {
    icon: "🛡️",
    titleKey: "violenceProtection",
    descriptionKey: "violenceDescription"
  },
  {
    icon: "💼",
    titleKey: "workplaceRights",
    descriptionKey: "workplaceDescription"
  },
  {
    icon: "📚",
    titleKey: "educationRight",
    descriptionKey: "educationDescription"
  }
];

export default function RightsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="page-container">

      <div className="page-banner">

        <button
          className="back-button white"
          onClick={() => navigate("/home")}
        >
          ← {t("back")}
        </button>

        <h1>
          ⚖️ {t("womensRightsTitle")}
        </h1>

        <p>
          {t("rightsIntro")}
        </p>

      </div>

      <div className="scheme-list">

        {rights.map((right, index) => (
          <div
            className="scheme-list-card"
            key={index}
          >

            <div className="scheme-icon">
              {right.icon}
            </div>

            <div className="scheme-info">

              <h2>
                {t(right.titleKey)}
              </h2>

              <p>
                {t(right.descriptionKey)}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}