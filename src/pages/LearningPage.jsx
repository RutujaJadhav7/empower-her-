import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  learningItems,
  learningUi,
  getLearnedTopics
} from "../data/learningTopics";

import "./LearningTopicPage.css";

function LearningPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [level, setLevel] = useState("all");
  const [learnedTopics] = useState(() => getLearnedTopics());

  const savedLanguage =
    localStorage.getItem("selectedLanguage") ||
    i18n.language ||
    "en";

  const language = learningUi[savedLanguage]
    ? savedLanguage
    : "en";

  const ui = learningUi[language];

  const filteredItems =
    level === "all"
      ? learningItems
      : learningItems.filter(
          (item) => item.levelKey === level
        );

  return (
    <div className="page-container">

      {/* PAGE HEADER */}

      <div className="page-banner">

        <button
          className="back-button white"
          onClick={() => navigate("/home")}
        >
          ← {t("back")}
        </button>

        <h1>
          📚 {t("learningTitle")}
        </h1>

        <p>
          {t("learningIntro")}
        </p>

      </div>

      {/* LEARNING CONTENT */}

      <div className="learning-content">

        <div className="learning-intro-card">

          <h2>
            {t("learnAtYourOwnPace")} 🌸
          </h2>

          <p>
            {t("learningDescription")}
          </p>

        </div>

        <p className="progress-text">
          {ui.progress
            .replace("{n}", learnedTopics.length)
            .replace("{total}", learningItems.length)}
        </p>

        {/* FILTER BUTTONS */}

        <div className="filter-buttons">

          <button
            type="button"
            className={
              level === "all"
                ? "active"
                : ""
            }
            onClick={() => setLevel("all")}
          >
            {t("all")}
          </button>

          <button
            type="button"
            className={
              level === "beginner"
                ? "active"
                : ""
            }
            onClick={() => setLevel("beginner")}
          >
            {t("beginner")}
          </button>

          <button
            type="button"
            className={
              level === "advanced"
                ? "active"
                : ""
            }
            onClick={() => setLevel("advanced")}
          >
            {t("advanced")}
          </button>

        </div>

        {/* LEARNING CARDS */}

        <div className="learning-grid">

          {filteredItems.map((item) => {

            const isLearned = learnedTopics.includes(item.id);

            return (
              <div
                className="learning-card"
                key={item.id}
              >

                <div className="learning-icon">
                  {item.icon}
                </div>

                <span className="level-badge">
                  {t(item.levelKey)}
                </span>

                {isLearned && (
                  <span className="learned-badge">
                    {ui.learnedBadge}
                  </span>
                )}

                <h2>
                  {t(item.titleKey)}
                </h2>

                <h3>
                  {t(item.categoryKey)}
                </h3>

                <p>
                  {t(item.descriptionKey)}
                </p>

                <button
                  type="button"
                  className="watch-button"
                  onClick={() =>
                    navigate(`/learning/${item.id}`)
                  }
                >
                  {ui.startLearning}
                </button>

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
}

export default LearningPage;