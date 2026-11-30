import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  speakText,
  stopSpeaking
} from "../services/voiceService";

const languageMap = {
  en: "en-IN",
  kn: "kn-IN",
  hi: "hi-IN",
  mr: "mr-IN"
};

export default function VoiceAssistantPage() {
  const { t, i18n } = useTranslation();

  const [isListening, setIsListening] =
    useState(false);

  const [spokenText, setSpokenText] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const language =
    localStorage.getItem("selectedLanguage") ||
    i18n.language ||
    "en";

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  useEffect(() => {
    stopSpeaking();

    return () => {
      stopSpeaking();
    };
  }, [language]);

  const getResponse = (text) => {
    const lowerText = text.toLowerCase();

    if (
      lowerText.includes("scheme") ||
      lowerText.includes("ಯೋಜನೆ") ||
      lowerText.includes("योजना") ||
      lowerText.includes("योजना")
    ) {
      return t("voiceSchemes");
    }

    if (
      lowerText.includes("business") ||
      lowerText.includes("ವ್ಯಾಪಾರ") ||
      lowerText.includes("व्यवसाय") ||
      lowerText.includes("व्यवसाय")
    ) {
      return t("voiceBusiness");
    }

    if (
      lowerText.includes("learn") ||
      lowerText.includes("ಕಲಿ") ||
      lowerText.includes("सीख") ||
      lowerText.includes("शिका")
    ) {
      return t("voiceLearning");
    }

    if (
      lowerText.includes("right") ||
      lowerText.includes("ಹಕ್ಕು") ||
      lowerText.includes("अधिकार") ||
      lowerText.includes("हक्क")
    ) {
      return t("voiceRights");
    }

    return t("voiceWelcome");
  };

  const startListening = () => {
    if (!SpeechRecognition) {
      const message = t("voiceWelcome");
      setAnswer(message);
      speakText(message, language);
      return;
    }

    stopSpeaking();

    const recognition =
      new SpeechRecognition();

    recognition.lang =
      languageMap[language] || "en-IN";

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setSpokenText("");
      setAnswer("");
    };

    recognition.onresult = (event) => {
      const text =
        event.results[0][0].transcript;

      setSpokenText(text);

      const response =
        getResponse(text);

      setAnswer(response);

      speakText(response, language);
    };

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="page-container">

      <div className="page-banner">

        <h1>
          🎤 {t("voiceAssistantTitle")}
        </h1>

        <p>
          {t("tapMicrophone")}
        </p>

      </div>

      <div className="voice-page">

        <button
          className={`microphone-button ${
            isListening ? "listening" : ""
          }`}
          onClick={startListening}
        >
          🎤
        </button>

        <h2>
          {isListening
            ? t("listening")
            : t("speakNow")}
        </h2>

        {spokenText && (
          <div className="voice-result">

            <h3>
              {t("youSaid")}
            </h3>

            <p>
              {spokenText}
            </p>

          </div>
        )}

        {answer && (
          <div className="voice-result">

            <h3>
              {t("listenToAnswer")}
            </h3>

            <p>
              {answer}
            </p>

          </div>
        )}

      </div>

    </div>
  );
}