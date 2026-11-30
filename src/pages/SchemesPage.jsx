import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const schemes = [
  {
    id: "pm-kisan",
    icon: "🌾",
    nameKey: "pmKisan",
    descriptionKey: "pmKisanDescription"
  },
  {
    id: "ayushman",
    icon: "🏥",
    nameKey: "ayushmanBharat",
    descriptionKey: "ayushmanDescription"
  },
  {
    id: "ujjwala",
    icon: "🔥",
    nameKey: "pmUjjwala",
    descriptionKey: "ujjwalaDescription"
  },
  {
    id: "awas",
    icon: "🏠",
    nameKey: "pmAwas",
    descriptionKey: "awasDescription"
  }
];

export default function SchemesPage() {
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

        <h1>🏛️ {t("governmentSchemesTitle")}</h1>

        <p>{t("schemesIntro")}</p>

      </div>

      <div className="scheme-list">

        {schemes.map((scheme) => (
          <div
            className="scheme-list-card"
            key={scheme.id}
          >

            <div className="scheme-icon">
              {scheme.icon}
            </div>

            <div className="scheme-info">

              <h2>
                {t(scheme.nameKey)}
              </h2>

              <p>
                {t(scheme.descriptionKey)}
              </p>

            </div>

            <button
              className="view-button"
              onClick={() =>
                navigate(`/schemes/${scheme.id}`)
              }
            >
              {t("view")} →
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}