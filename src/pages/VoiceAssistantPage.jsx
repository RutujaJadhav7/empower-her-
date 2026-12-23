
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  speakText,
  stopSpeaking
} from "../services/voiceService";

import { sendChatMessage } from "../services/api";

const languageMap = {
  en: "en-IN",
  kn: "kn-IN",
  hi: "hi-IN",
  mr: "mr-IN"
};

export default function VoiceAssistantPage() {
  const { t, i18n } = useTranslation();

  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [spokenText, setSpokenText] = useState("");
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const language =
    localStorage.getItem("selectedLanguage") ||
    i18n.language?.split("-")[0] ||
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

  // Send question to Gemini AI
  const askSakhi = async (text) => {
    if (!text.trim()) return;

    stopSpeaking();

    setIsLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await sendChatMessage(
        text,
        language
      );

      setAnswer(response);

      speakText(response, language);

    } catch (err) {
      console.error("Sakhi AI error:", err);

      setError(
        "Sorry, Sakhi AI is temporarily unavailable. Please try again."
      );

    } finally {
      setIsLoading(false);
    }
  };

  // Send typed message
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!message.trim() || isLoading) return;

    const question = message.trim();

    setSpokenText(question);
    setMessage("");

    await askSakhi(question);
  };

  // Start voice recognition
  const startListening = () => {
    if (!SpeechRecognition) {
      setError(
        "Voice recognition is not supported in this browser. Please type your question."
      );
      return;
    }

    if (isListening || isLoading) return;

    stopSpeaking();

    const recognition = new SpeechRecognition();

    recognition.lang =
      languageMap[language] || "en-IN";

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setSpokenText("");
      setAnswer("");
      setError("");
    };

    recognition.onresult = async (event) => {
      const text =
        event.results[0][0].transcript;

      setSpokenText(text);

      await askSakhi(text);
    };

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      setError(
        "Could not recognize your voice. Please try again."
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
          Ask Sakhi AI anything. Speak or type in your language.
        </p>
      </div>

      <div className="voice-page">

        <div className="voice-result">
          <h2>💜 Sakhi AI Assistant</h2>

          <p>
            Your friendly AI assistant for women's
            empowerment, government schemes, education
            and business opportunities.
          </p>
        </div>

        {/* Microphone */}
        <button
          type="button"
          className={`microphone-button ${
            isListening ? "listening" : ""
          }`}
          onClick={startListening}
          disabled={isLoading || isListening}
          aria-label="Ask Sakhi using your voice"
        >
          {isListening ? "🔴" : "🎤"}
        </button>

        <h2>
          {isListening
            ? "Listening... Speak now"
            : "Tap the microphone to speak"}
        </h2>

        {/* Typed message */}
        <form onSubmit={handleSubmit}>

          <textarea
            value={message}
            onChange={(event) =>
              setMessage(event.target.value)
            }
            placeholder="Type your question here..."
            rows={3}
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #ccc",
              fontSize: "16px",
              marginTop: "20px"
            }}
          />

          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            style={{
              padding: "14px 28px",
              borderRadius: "10px",
              marginTop: "12px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            {isLoading ? "Thinking..." : "Send to Sakhi AI"}
          </button>

        </form>

        {/* User question */}
        {spokenText && (
          <div className="voice-result">
            <h3>🗣️ Your Question</h3>
            <p>{spokenText}</p>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="voice-result">
            <h3>💜 Sakhi AI is thinking...</h3>
            <p>Please wait for your answer.</p>
          </div>
        )}

        {/* AI response */}
        {answer && (
          <div className="voice-result">
            <h3>💜 Sakhi AI's Answer</h3>
            <p style={{ whiteSpace: "pre-wrap" }}>
              {answer}
            </p>

            <button
              type="button"
              onClick={() => speakText(answer, language)}
            >
              🔊 Listen Again
            </button>

            <button
              type="button"
              onClick={stopSpeaking}
            >
              ⏹ Stop Voice
            </button>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="voice-result">
            <p>{error}</p>
          </div>
        )}

      </div>

    </div>
  );
}
