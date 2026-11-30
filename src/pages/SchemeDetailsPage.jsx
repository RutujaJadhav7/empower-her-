import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  speakText,
  stopSpeaking,
} from "../services/voiceService";

const schemes = {
  en: {
    "pm-kisan": {
      name: "PM-KISAN",
      icon: "🌾",
      description: "Financial support for eligible farmers.",
      benefit: "Up to ₹6,000 per year",
      eligibility: [
        "You should be a farmer",
        "You should meet the scheme conditions",
        "You should have valid identification and bank details",
      ],
      documents: [
        "Aadhaar Card",
        "Bank Account",
        "Land Records",
      ],
      apply:
        "You can apply through the official PM-KISAN portal or with help from a nearby government service centre.",
    },

    ayushman: {
      name: "Ayushman Bharat",
      icon: "🏥",
      description: "Health coverage for eligible families.",
      benefit: "Health coverage for eligible families",
      eligibility: [
        "Family must be eligible under the scheme",
        "Valid identification is required",
      ],
      documents: [
        "Aadhaar Card",
        "Identity Proof",
        "Family Details",
      ],
      apply:
        "Visit an Ayushman Bharat help centre or the official government portal.",
    },

    ujjwala: {
      name: "PM Ujjwala Yojana",
      icon: "🔥",
      description:
        "LPG connection support for eligible households.",
      benefit: "Support for LPG connection",
      eligibility: [
        "Applicant should be an eligible woman",
        "Household should meet scheme conditions",
      ],
      documents: [
        "Aadhaar Card",
        "Address Proof",
        "Bank Details",
      ],
      apply:
        "Visit a nearby LPG distributor or the official government service.",
    },

    awas: {
      name: "PM Awas Yojana",
      icon: "🏠",
      description: "Housing support for eligible families.",
      benefit: "Housing assistance",
      eligibility: [
        "Family should meet the scheme eligibility conditions",
        "Applicant should provide required documents",
      ],
      documents: [
        "Aadhaar Card",
        "Address Proof",
        "Income/Family Details",
      ],
      apply:
        "Contact your local government office or designated housing service centre.",
    },
  },

  kn: {
    "pm-kisan": {
      name: "PM-KISAN",
      icon: "🌾",
      description: "ಅರ್ಹ ರೈತರಿಗೆ ಆರ್ಥಿಕ ಸಹಾಯ.",
      benefit: "ವರ್ಷಕ್ಕೆ ₹6,000 ವರೆಗೆ",
      eligibility: [
        "ನೀವು ರೈತರಾಗಿರಬೇಕು",
        "ನೀವು ಯೋಜನೆಯ ನಿಯಮಗಳನ್ನು ಪೂರೈಸಬೇಕು",
        "ನಿಮ್ಮ ಬಳಿ ಮಾನ್ಯ ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳು ಇರಬೇಕು",
      ],
      documents: [
        "ಆಧಾರ್ ಕಾರ್ಡ್",
        "ಬ್ಯಾಂಕ್ ಖಾತೆ",
        "ಭೂ ದಾಖಲೆಗಳು",
      ],
      apply:
        "ಅಧಿಕೃತ PM-KISAN ಪೋರ್ಟಲ್ ಮೂಲಕ ಅಥವಾ ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಸೇವಾ ಕೇಂದ್ರದ ಸಹಾಯದಿಂದ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
    },

    ayushman: {
      name: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್",
      icon: "🏥",
      description: "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಆರೋಗ್ಯ ರಕ್ಷಣೆ.",
      benefit: "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಆರೋಗ್ಯ ರಕ್ಷಣೆ",
      eligibility: [
        "ಕುಟುಂಬವು ಯೋಜನೆಯ ಅಡಿಯಲ್ಲಿ ಅರ್ಹವಾಗಿರಬೇಕು",
        "ಮಾನ್ಯ ಗುರುತಿನ ಚೀಟಿ ಅಗತ್ಯವಿದೆ",
      ],
      documents: [
        "ಆಧಾರ್ ಕಾರ್ಡ್",
        "ಗುರುತಿನ ಪುರಾವೆ",
        "ಕುಟುಂಬದ ವಿವರಗಳು",
      ],
      apply:
        "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಸಹಾಯ ಕೇಂದ್ರಕ್ಕೆ ಅಥವಾ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
    },

    ujjwala: {
      name: "PM ಉಜ್ವಲ ಯೋಜನೆ",
      icon: "🔥",
      description:
        "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ LPG ಸಂಪರ್ಕದ ಸಹಾಯ.",
      benefit: "LPG ಸಂಪರ್ಕಕ್ಕಾಗಿ ಸಹಾಯ",
      eligibility: [
        "ಅರ್ಜಿದಾರರು ಅರ್ಹ ಮಹಿಳೆಯಾಗಿರಬೇಕು",
        "ಕುಟುಂಬವು ಯೋಜನೆಯ ನಿಯಮಗಳನ್ನು ಪೂರೈಸಬೇಕು",
      ],
      documents: [
        "ಆಧಾರ್ ಕಾರ್ಡ್",
        "ವಿಳಾಸದ ಪುರಾವೆ",
        "ಬ್ಯಾಂಕ್ ವಿವರಗಳು",
      ],
      apply:
        "ಹತ್ತಿರದ LPG ವಿತರಕರನ್ನು ಅಥವಾ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಸೇವೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },

    awas: {
      name: "PM ಆವಾಸ್ ಯೋಜನೆ",
      icon: "🏠",
      description:
        "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ವಸತಿ ಸಹಾಯ.",
      benefit: "ಮನೆಗಾಗಿ ಸಹಾಯ",
      eligibility: [
        "ಕುಟುಂಬವು ಯೋಜನೆಯ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಪೂರೈಸಬೇಕು",
        "ಅರ್ಜಿದಾರರು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ನೀಡಬೇಕು",
      ],
      documents: [
        "ಆಧಾರ್ ಕಾರ್ಡ್",
        "ವಿಳಾಸದ ಪುರಾವೆ",
        "ಆದಾಯ / ಕುಟುಂಬದ ವಿವರಗಳು",
      ],
      apply:
        "ನಿಮ್ಮ ಸ್ಥಳೀಯ ಸರ್ಕಾರಿ ಕಚೇರಿ ಅಥವಾ ನಿಗದಿತ ವಸತಿ ಸೇವಾ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },
  },

  hi: {
    "pm-kisan": {
      name: "PM-KISAN",
      icon: "🌾",
      description: "पात्र किसानों के लिए आर्थिक सहायता।",
      benefit: "प्रति वर्ष ₹6,000 तक",
      eligibility: [
        "आप किसान होने चाहिए",
        "आपको योजना की शर्तों को पूरा करना चाहिए",
        "आपके पास वैध पहचान और बैंक विवरण होने चाहिए",
      ],
      documents: [
        "आधार कार्ड",
        "बैंक खाता",
        "भूमि के दस्तावेज",
      ],
      apply:
        "आप आधिकारिक PM-KISAN पोर्टल के माध्यम से या पास के सरकारी सेवा केंद्र की सहायता से आवेदन कर सकते हैं।",
    },

    ayushman: {
      name: "आयुष्मान भारत",
      icon: "🏥",
      description: "पात्र परिवारों के लिए स्वास्थ्य कवरेज।",
      benefit: "पात्र परिवारों के लिए स्वास्थ्य कवरेज",
      eligibility: [
        "परिवार योजना के अंतर्गत पात्र होना चाहिए",
        "वैध पहचान पत्र आवश्यक है",
      ],
      documents: [
        "आधार कार्ड",
        "पहचान प्रमाण",
        "परिवार का विवरण",
      ],
      apply:
        "आयुष्मान भारत सहायता केंद्र या आधिकारिक सरकारी पोर्टल पर जाएँ।",
    },

    ujjwala: {
      name: "PM उज्ज्वला योजना",
      icon: "🔥",
      description:
        "पात्र परिवारों के लिए LPG कनेक्शन सहायता।",
      benefit: "LPG कनेक्शन के लिए सहायता",
      eligibility: [
        "आवेदक पात्र महिला होनी चाहिए",
        "परिवार को योजना की शर्तों को पूरा करना चाहिए",
      ],
      documents: [
        "आधार कार्ड",
        "पते का प्रमाण",
        "बैंक विवरण",
      ],
      apply:
        "नजदीकी LPG वितरक या आधिकारिक सरकारी सेवा से संपर्क करें।",
    },

    awas: {
      name: "PM आवास योजना",
      icon: "🏠",
      description:
        "पात्र परिवारों के लिए आवास सहायता।",
      benefit: "आवास सहायता",
      eligibility: [
        "परिवार को योजना की पात्रता शर्तों को पूरा करना चाहिए",
        "आवेदक को आवश्यक दस्तावेज देने चाहिए",
      ],
      documents: [
        "आधार कार्ड",
        "पते का प्रमाण",
        "आय / परिवार का विवरण",
      ],
      apply:
        "अपने स्थानीय सरकारी कार्यालय या निर्धारित आवास सेवा केंद्र से संपर्क करें।",
    },
  },

  mr: {
    "pm-kisan": {
      name: "PM-KISAN",
      icon: "🌾",
      description: "पात्र शेतकऱ्यांसाठी आर्थिक मदत.",
      benefit: "दरवर्षी ₹6,000 पर्यंत",
      eligibility: [
        "तुम्ही शेतकरी असणे आवश्यक आहे",
        "तुम्ही योजनेच्या अटी पूर्ण करणे आवश्यक आहे",
        "तुमच्याकडे वैध ओळखपत्र आणि बँक खात्याची माहिती असणे आवश्यक आहे",
      ],
      documents: [
        "आधार कार्ड",
        "बँक खाते",
        "जमिनीची कागदपत्रे",
      ],
      apply:
        "अधिकृत PM-KISAN पोर्टलद्वारे किंवा जवळच्या सरकारी सेवा केंद्राच्या मदतीने अर्ज करू शकता.",
    },

    ayushman: {
      name: "आयुष्मान भारत",
      icon: "🏥",
      description:
        "पात्र कुटुंबांसाठी आरोग्य संरक्षण.",
      benefit:
        "पात्र कुटुंबांसाठी आरोग्य संरक्षण",
      eligibility: [
        "कुटुंब योजनेअंतर्गत पात्र असणे आवश्यक आहे",
        "वैध ओळखपत्र आवश्यक आहे",
      ],
      documents: [
        "आधार कार्ड",
        "ओळखपत्र",
        "कुटुंबाची माहिती",
      ],
      apply:
        "आयुष्मान भारत मदत केंद्राला किंवा अधिकृत सरकारी पोर्टलला भेट द्या.",
    },

    ujjwala: {
      name: "PM उज्ज्वला योजना",
      icon: "🔥",
      description:
        "पात्र कुटुंबांसाठी LPG कनेक्शनची मदत.",
      benefit: "LPG कनेक्शनसाठी मदत",
      eligibility: [
        "अर्जदार पात्र महिला असणे आवश्यक आहे",
        "कुटुंबाने योजनेच्या अटी पूर्ण करणे आवश्यक आहे",
      ],
      documents: [
        "आधार कार्ड",
        "पत्त्याचा पुरावा",
        "बँक खात्याची माहिती",
      ],
      apply:
        "जवळच्या LPG वितरकाशी किंवा अधिकृत सरकारी सेवेशी संपर्क साधा.",
    },

    awas: {
      name: "PM आवास योजना",
      icon: "🏠",
      description:
        "पात्र कुटुंबांसाठी घरासाठी मदत.",
      benefit: "घरासाठी मदत",
      eligibility: [
        "कुटुंबाने योजनेच्या पात्रता अटी पूर्ण करणे आवश्यक आहे",
        "अर्जदाराने आवश्यक कागदपत्रे सादर करणे आवश्यक आहे",
      ],
      documents: [
        "आधार कार्ड",
        "पत्त्याचा पुरावा",
        "उत्पन्न / कुटुंबाची माहिती",
      ],
      apply:
        "तुमच्या स्थानिक सरकारी कार्यालयाशी किंवा नियुक्त गृहनिर्माण सेवा केंद्राशी संपर्क साधा.",
    },
  },
};

const questionsByLanguage = {
  en: [
    "Are you interested in this scheme?",
    "Do you have the required documents?",
    "Would you like to apply for this scheme?",
  ],

  kn: [
    "ನೀವು ಈ ಯೋಜನೆಯಲ್ಲಿ ಆಸಕ್ತಿ ಹೊಂದಿದ್ದೀರಾ?",
    "ನಿಮ್ಮ ಬಳಿ ಅಗತ್ಯ ದಾಖಲೆಗಳಿವೆಯೇ?",
    "ನೀವು ಈ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಬಯಸುತ್ತೀರಾ?",
  ],

  hi: [
    "क्या आप इस योजना में रुचि रखते हैं?",
    "क्या आपके पास आवश्यक दस्तावेज हैं?",
    "क्या आप इस योजना के लिए आवेदन करना चाहते हैं?",
  ],

  mr: [
    "तुम्हाला या योजनेमध्ये स्वारस्य आहे का?",
    "तुमच्याकडे आवश्यक कागदपत्रे आहेत का?",
    "तुम्हाला या योजनेसाठी अर्ज करायचा आहे का?",
  ],
};

const commonText = {
  en: {
    back: "Back",
    listen: "Listen",
    benefit: "Benefit",
    whoCanApply: "Who can apply?",
    documents: "Documents needed",
    check: "Check if this is right for you",
    question: "Question",
    of: "of",
    yes: "YES",
    no: "NO",
    thankYou: "Thank you!",
    result:
      "Based on your answers, please check the official eligibility requirements before applying.",
    listenApply: "Listen to How to Apply",
    notFound: "Scheme not found",
  },

  kn: {
    back: "ಹಿಂದೆ",
    listen: "ಕೇಳಿ",
    benefit: "ಪ್ರಯೋಜನ",
    whoCanApply: "ಯಾರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು?",
    documents: "ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು",
    check: "ಈ ಯೋಜನೆ ನಿಮಗೆ ಸೂಕ್ತವೇ ಎಂದು ಪರಿಶೀಲಿಸಿ",
    question: "ಪ್ರಶ್ನೆ",
    of: "ರಲ್ಲಿ",
    yes: "ಹೌದು",
    no: "ಇಲ್ಲ",
    thankYou: "ಧನ್ಯವಾದಗಳು!",
    result:
      "ನಿಮ್ಮ ಉತ್ತರಗಳ ಆಧಾರದ ಮೇಲೆ, ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    listenApply: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನವನ್ನು ಕೇಳಿ",
    notFound: "ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ",
  },

  hi: {
    back: "वापस",
    listen: "सुनें",
    benefit: "लाभ",
    whoCanApply: "कौन आवेदन कर सकता है?",
    documents: "आवश्यक दस्तावेज",
    check: "जाँचें कि यह आपके लिए सही है या नहीं",
    question: "प्रश्न",
    of: "में से",
    yes: "हाँ",
    no: "नहीं",
    thankYou: "धन्यवाद!",
    result:
      "आपके उत्तरों के आधार पर, आवेदन करने से पहले आधिकारिक पात्रता आवश्यकताओं की जाँच करें।",
    listenApply: "आवेदन करने का तरीका सुनें",
    notFound: "योजना नहीं मिली",
  },

  mr: {
    back: "मागे",
    listen: "ऐका",
    benefit: "लाभ",
    whoCanApply: "कोण अर्ज करू शकते?",
    documents: "आवश्यक कागदपत्रे",
    check: "ही योजना तुमच्यासाठी योग्य आहे का ते तपासा",
    question: "प्रश्न",
    of: "पैकी",
    yes: "होय",
    no: "नाही",
    thankYou: "धन्यवाद!",
    result:
      "तुमच्या उत्तरांनुसार, अर्ज करण्यापूर्वी अधिकृत पात्रता अटी तपासा.",
    listenApply: "अर्ज करण्याची पद्धत ऐका",
    notFound: "योजना सापडली नाही",
  },
};

export default function SchemeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  const language =
    localStorage.getItem("selectedLanguage") ||
    i18n.language ||
    "en";

  const currentLanguage = ["en", "kn", "hi", "mr"].includes(language)
    ? language
    : "en";

  const scheme =
    schemes[currentLanguage]?.[id] ||
    schemes.en[id];

  const text = commonText[currentLanguage];

  const questions =
    questionsByLanguage[currentLanguage];

  const [question, setQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const speak = (speechText) => {
    stopSpeaking();

    speakText(
      speechText,
      currentLanguage,
      {
        onError: (error) => {
          console.error("Voice error:", error);
        },
      }
    );
  };

  const answerQuestion = (answer) => {
    const newAnswers = [...answers, answer];

    setAnswers(newAnswers);

    if (question < questions.length - 1) {
      setQuestion(question + 1);
    } else {
      setShowResult(true);
    }
  };

  if (!scheme) {
    return (
      <div className="page-container">

        <h2>{text.notFound}</h2>

        <button
          onClick={() => navigate("/schemes")}
        >
          ← {text.back}
        </button>

      </div>
    );
  }

  return (
    <div className="page-container">

      <button
        className="back-button"
        onClick={() => navigate("/schemes")}
      >
        ← {text.back}
      </button>

      <div className="scheme-detail-header">

        <div className="big-icon">
          {scheme.icon}
        </div>

        <h1>{scheme.name}</h1>

        <p>{scheme.description}</p>

        <button
          className="listen-button"
          onClick={() =>
            speak(
              `${scheme.name}. ${scheme.description}. ${text.benefit}: ${scheme.benefit}`
            )
          }
        >
          🔊 {text.listen}
        </button>

      </div>

      <section className="detail-card">

        <h2>
          💰 {text.benefit}
        </h2>

        <p>
          {scheme.benefit}
        </p>

      </section>

      <section className="detail-card">

        <h2>
          👩 {text.whoCanApply}
        </h2>

        {scheme.eligibility.map(
          (item, index) => (
            <p key={index}>
              ✓ {item}
            </p>
          )
        )}

      </section>

      <section className="detail-card">

        <h2>
          📄 {text.documents}
        </h2>

        {scheme.documents.map(
          (item, index) => (
            <p key={index}>
              • {item}
            </p>
          )
        )}

      </section>

      <section className="eligibility-box">

        <h2>
          🤔 {text.check}
        </h2>

        {!showResult ? (
          <>
            <p className="question-number">
              {text.question} {question + 1} {text.of}{" "}
              {questions.length}
            </p>

            <h3>
              {questions[question]}
            </h3>

            <div className="yes-no-buttons">

              <button
                onClick={() =>
                  answerQuestion("yes")
                }
              >
                ✅ {text.yes}
              </button>

              <button
                onClick={() =>
                  answerQuestion("no")
                }
              >
                ❌ {text.no}
              </button>

            </div>
          </>
        ) : (
          <div className="result-box">

            <h3>
              🎉 {text.thankYou}
            </h3>

            <p>
              {text.result}
            </p>

            <button
              className="apply-button"
              onClick={() =>
                speak(scheme.apply)
              }
            >
              🔊 {text.listenApply}
            </button>

            <p className="apply-text">
              {scheme.apply}
            </p>

          </div>
        )}

      </section>

    </div>
  );
}