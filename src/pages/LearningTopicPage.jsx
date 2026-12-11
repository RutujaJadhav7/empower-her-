import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import YouTube from "react-youtube";

import {
  learningItems,
  topicContent,
  learningUi,
  getVideoId,
  getLearnedTopics,
  saveLearnedTopic
} from "../data/learningTopics";

import "./LearningTopicPage.css";

function LearningTopicPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const topicId = Number(id);

  const savedLanguage =
    localStorage.getItem("selectedLanguage") ||
    i18n.language ||
    "en";

  const language = learningUi[savedLanguage]
    ? savedLanguage
    : "en";

  const ui = learningUi[language];

  const item = learningItems.find(
    (topic) => topic.id === topicId
  );

  const content =
    topicContent[topicId]?.[language] ||
    topicContent[topicId]?.en;

  // "yes" or "no" after the user answers the first question
  const [answer, setAnswer] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [learned, setLearned] = useState(() =>
    getLearnedTopics().includes(topicId)
  );

  const markAsLearned = () => {
    saveLearnedTopic(topicId);
    setLearned(true);
  };

  if (!item || !content) {
    return (
      <div className="page-container">
        <div className="topic-wrapper">
          <div className="topic-card">
            <p className="topic-paragraph">{ui.notFound}</p>
            <button
              type="button"
              className="watch-button"
              onClick={() => navigate("/learning")}
            >
              ← {t("back")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const videoUrl =
    item.videos[language] || item.videos.en;

  return (
    <div className="page-container">

      {/* HEADER */}

      <div className="page-banner">
        <button
          className="back-button white"
          onClick={() => navigate("/learning")}
        >
          ← {t("back")}
        </button>

        <h1>
          {item.icon} {t(item.titleKey)}
        </h1>

        <p>{t(item.categoryKey)}</p>
      </div>

      <div className="topic-wrapper">

        {/* STEP 1: QUESTION */}

        <div className="topic-card">
          <h2>💭 {ui.quickQuestion}</h2>

          <p className="topic-question">
            {content.question}
          </p>

          <div className="answer-buttons">
            <button
              type="button"
              className={
                answer === "yes"
                  ? "answer-button selected"
                  : "answer-button"
              }
              onClick={() => setAnswer("yes")}
            >
              👍 {ui.yes}
            </button>

            <button
              type="button"
              className={
                answer === "no"
                  ? "answer-button selected"
                  : "answer-button"
              }
              onClick={() => setAnswer("no")}
            >
              🌱 {ui.no}
            </button>
          </div>

          {answer && (
            <div className="answer-reply">
              {answer === "yes"
                ? ui.yesReply
                : ui.noReply}
            </div>
          )}
        </div>

        {/* STEP 2: LEARN (shown after answering) */}

        {answer && (
          <>
            <div className="topic-card topic-fade">
              <h2>📖 {ui.aboutTopic}</h2>

              <p className="topic-paragraph">
                {content.paragraph}
              </p>
            </div>

            <div className="topic-card topic-fade">
              <h2>⭐ {ui.keyPoints}</h2>

              <ul className="key-points">
                {content.points.map((point, index) => (
                  <li key={index}>
                    <span className="key-number">
                      {index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="topic-card try-card topic-fade">
              <h2>✏️ {ui.tryToday}</h2>

              <p className="topic-paragraph">
                {content.tryToday}
              </p>
            </div>

            {/* STEP 3: VIDEO + DONE */}

            <div className="topic-actions topic-fade">
              <button
                type="button"
                className="watch-button"
                onClick={() => setShowVideo(true)}
              >
                ▶ {t("watchVideo")}
              </button>

              <button
                type="button"
                className={
                  learned
                    ? "learned-button done"
                    : "learned-button"
                }
                onClick={markAsLearned}
                disabled={learned}
              >
                {learned
                  ? ui.learned
                  : ui.markLearned}
              </button>

              {learned && (
                <div className="congrats-box">
                  {ui.congrats}
                </div>
              )}
            </div>
          </>
        )}

      </div>

      {/* VIDEO POP-UP */}

      {showVideo && (
        <div
          className="video-modal"
          onClick={() => setShowVideo(false)}
        >
          <div
            className="video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="close-video"
              onClick={() => setShowVideo(false)}
            >
              ✕ {t("close")}
            </button>

            <YouTube
              videoId={getVideoId(videoUrl)}
              opts={{
                width: "100%",
                playerVars: {
                  autoplay: 1,
                  rel: 0
                }
              }}
            />
          </div>
        </div>
      )}

    </div>
  );
}

export default LearningTopicPage;
