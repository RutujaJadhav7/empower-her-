import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import YouTube from "react-youtube";

const learningItems = [
  {
    id: 1,
    icon: "🌾",
    titleKey: "basicFarming",
    descriptionKey: "basicFarmingDescription",
    categoryKey: "farming",
    levelKey: "beginner",
    videos: {
      en: "https://www.youtube.com/watch?v=r_CWfywjfZs",
      hi: "https://www.youtube.com/watch?v=r_CWfywjfZs",
      kn: "https://www.youtube.com/watch?v=6ehU1jLf9-Q",
      mr: "https://www.youtube.com/watch?v=r_CWfywjfZs"
    }
  },
  {
    id: 2,
    icon: "🧵",
    titleKey: "basicTailoring",
    descriptionKey: "basicTailoringDescription",
    categoryKey: "tailoring",
    levelKey: "beginner",
    videos: {
      en: "https://www.youtube.com/watch?v=5AShoxStgbY",
      hi: "https://www.youtube.com/watch?v=5AShoxStgbY",
      kn: "https://www.youtube.com/watch?v=JwQWIeOK0oQ",
      mr: "https://www.youtube.com/watch?v=E_vS2u7p1nA"
    }
  },
  {
    id: 3,
    icon: "💻",
    titleKey: "computerBasics",
    descriptionKey: "computerBasicsDescription",
    categoryKey: "computer",
    levelKey: "beginner",
    videos: {
      en: "https://www.youtube.com/watch?v=jzvMjRTmlt8",
      hi: "https://www.youtube.com/watch?v=eYeCm6ydhaM",
      kn: "https://www.youtube.com/watch?v=U-Mqz58140E",
      mr: "https://www.youtube.com/watch?v=5SbGMtAXUj8"
    }
  },
  {
    id: 4,
    icon: "💼",
    titleKey: "smallBusiness",
    descriptionKey: "smallBusinessDescription",
    categoryKey: "business",
    levelKey: "beginner",
    videos: {
      en: "https://www.youtube.com/watch?v=D6FRruLBUoI",
      hi: "https://www.youtube.com/watch?v=D6FRruLBUoI",
      kn: "https://www.youtube.com/watch?v=D6FRruLBUoI",
      mr: "https://www.youtube.com/watch?v=D6FRruLBUoI"
    }
  },
  {
    id: 5,
    icon: "💳",
    titleKey: "digitalPayments",
    descriptionKey: "digitalPaymentsDescription",
    categoryKey: "business",
    levelKey: "beginner",
    videos: {
      en: "https://www.youtube.com/watch?v=X0-QiPD4kqs",
      hi: "https://www.youtube.com/watch?v=g-Mfbk4j0Y8",
      kn: "https://www.youtube.com/watch?v=H1Mk4Wjj1DI",
      mr: "https://www.youtube.com/watch?v=SlcURyB0FGQ"
    }
  },
  {
    id: 6,
    icon: "🌱",
    titleKey: "kitchenGardening",
    descriptionKey: "kitchenGardeningDescription",
    categoryKey: "farming",
    levelKey: "beginner",
    videos: {
      en: "https://www.youtube.com/watch?v=WsUhEguWk8E",
      hi: "https://www.youtube.com/watch?v=WsUhEguWk8E",
      kn: "https://www.youtube.com/watch?v=WsUhEguWk8E",
      mr: "https://www.youtube.com/watch?v=EMr_e7AHkZs"
    }
  }
];

function getVideoId(url) {
  if (!url) return "";

  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/
  );

  return match ? match[1] : "";
}

function LearningPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [level, setLevel] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const language =
    localStorage.getItem("selectedLanguage") ||
    i18n.language ||
    "en";

  const filteredItems =
    level === "all"
      ? learningItems
      : learningItems.filter(
          (item) => item.levelKey === level
        );

  const openVideo = (videoUrl) => {
    setSelectedVideo(videoUrl);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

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

            const videoUrl =
              item.videos[language] ||
              item.videos.en;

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
                    openVideo(videoUrl)
                  }
                >
                  ▶ {t("watchVideo")}
                </button>

              </div>
            );
          })}

        </div>

      </div>

      {/* VIDEO MODAL */}

      {selectedVideo && (
        <div
          className="video-modal"
          onClick={closeVideo}
        >

          <div
            className="video-modal-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              type="button"
              className="close-video"
              onClick={closeVideo}
            >
              ✕ {t("close")}
            </button>

            <YouTube
              videoId={getVideoId(
                selectedVideo
              )}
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

export default LearningPage;