
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const tutorialContent = {
  en: {
    welcome: "Welcome to EmpowerHer Connect!",
    subtitle: "Learn. Grow. Empower Yourself.",
    steps: [
      {
        title: "Welcome to EmpowerHer Connect",
        description:
          "This platform helps women discover learning opportunities, explore government schemes, start small businesses and understand their rights.",
        icon: "🌸",
      },
      {
        title: "Create Your Account",
        description:
          "Enter a username and create a strong password. Confirm your password. Remember your username and password because you will need them whenever you log in again. Never share your password with anyone.",
        icon: "🔐",
      },
      {
        title: "Explore the Home Page",
        description:
          "The home page helps you find all the services available on EmpowerHer Connect. Tap the icons to explore different sections of the website.",
        icon: "🏠",
      },
      {
        title: "Learning Centre",
        description:
          "Watch useful educational videos about farming, tailoring, computer education, digital payments, small businesses and other practical skills. Learn at your own pace.",
        icon: "📚",
      },
      {
        title: "Business Ideas",
        description:
          "Explore ideas such as tailoring, tiffin services, pickle making, dairy farming and handicrafts. Discover opportunities to start your own business.",
        icon: "💼",
      },
      {
        title: "Government Schemes",
        description:
          "Explore government schemes and understand their benefits, eligibility requirements and application procedures.",
        icon: "🏛️",
      },
      {
        title: "Women's Rights",
        description:
          "Learn about equality, protection against violence, workplace rights, education and available support resources.",
        icon: "⚖️",
      },
      {
        title: "Voice Assistant",
        description:
          "Use the microphone to ask questions and receive helpful answers. You can explore the platform more easily using voice features where supported. You are now ready to get started!",
        icon: "🎤",
      },
    ],
    previous: "Previous",
    next: "Next",
    finish: "Continue to Registration",
    step: "Screen",
    of: "of",
    finalMessage: "You are ready to begin!",
  },

  kn: {
    welcome: "EmpowerHer Connect ಗೆ ಸ್ವಾಗತ!",
    subtitle: "ಕಲಿಯಿರಿ. ಬೆಳೆಯಿರಿ. ಸ್ವಾವಲಂಬಿಗಳಾಗಿ.",
    steps: [
      {
        title: "EmpowerHer Connect ಗೆ ಸ್ವಾಗತ",
        description:
          "ಈ ವೇದಿಕೆಯು ಮಹಿಳೆಯರಿಗೆ ಕಲಿಕೆಯ ಅವಕಾಶಗಳು, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಸಣ್ಣ ಉದ್ಯಮಗಳು ಮತ್ತು ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳ ಬಗ್ಗೆ ತಿಳಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        icon: "🌸",
      },
      {
        title: "ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ",
        description:
          "ಬಳಕೆದಾರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ. ಅದನ್ನು ಮತ್ತೊಮ್ಮೆ ನಮೂದಿಸಿ. ನಿಮ್ಮ ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನೆನಪಿಟ್ಟುಕೊಳ್ಳಿ. ಅವುಗಳನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
        icon: "🔐",
      },
      {
        title: "ಮುಖಪುಟವನ್ನು ಅನ್ವೇಷಿಸಿ",
        description:
          "ಮುಖಪುಟದಲ್ಲಿ EmpowerHer Connect ನ ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ಕಾಣಬಹುದು. ವಿವಿಧ ವಿಭಾಗಗಳನ್ನು ತೆರೆಯಲು ಐಕಾನ್‌ಗಳನ್ನು ಒತ್ತಿರಿ.",
        icon: "🏠",
      },
      {
        title: "ಕಲಿಕಾ ಕೇಂದ್ರ",
        description:
          "ಕೃಷಿ, ಹೊಲಿಗೆ, ಕಂಪ್ಯೂಟರ್ ಶಿಕ್ಷಣ, ಡಿಜಿಟಲ್ ಪಾವತಿ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳ ಬಗ್ಗೆ ಉಪಯುಕ್ತ ವೀಡಿಯೊಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
        icon: "📚",
      },
      {
        title: "ಉದ್ಯಮದ ಆಲೋಚನೆಗಳು",
        description:
          "ಹೊಲಿಗೆ, ಟಿಫಿನ್ ಸೇವೆ, ಉಪ್ಪಿನಕಾಯಿ ತಯಾರಿಕೆ, ಹೈನುಗಾರಿಕೆ ಮತ್ತು ಕರಕುಶಲ ವಸ್ತುಗಳಂತಹ ಉದ್ಯಮಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        icon: "💼",
      },
      {
        title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
        description:
          "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಪ್ರಯೋಜನಗಳು, ಅರ್ಹತೆ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        icon: "🏛️",
      },
      {
        title: "ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳು",
        description:
          "ಸಮಾನತೆ, ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣೆ, ಕೆಲಸದ ಸ್ಥಳದ ಹಕ್ಕುಗಳು, ಶಿಕ್ಷಣ ಮತ್ತು ಸಹಾಯ ಸೌಲಭ್ಯಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        icon: "⚖️",
      },
      {
        title: "ಧ್ವನಿ ಸಹಾಯಕ",
        description:
          "ಮೈಕ್ರೋಫೋನ್ ಬಳಸಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಮತ್ತು ಉತ್ತರಗಳನ್ನು ಪಡೆಯಿರಿ. ಈಗ ನೀವು EmpowerHer Connect ಬಳಸಲು ಸಿದ್ಧರಾಗಿದ್ದೀರಿ!",
        icon: "🎤",
      },
    ],
    previous: "ಹಿಂದೆ",
    next: "ಮುಂದೆ",
    finish: "ನೋಂದಣಿಗೆ ಮುಂದುವರಿಯಿರಿ",
    step: "ಪರದೆ",
    of: "ರಲ್ಲಿ",
    finalMessage: "ನೀವು ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಾಗಿದ್ದೀರಿ!",
  },

  hi: {
    welcome: "EmpowerHer Connect में आपका स्वागत है!",
    subtitle: "सीखें। आगे बढ़ें। आत्मनिर्भर बनें।",
    steps: [
      {
        title: "EmpowerHer Connect में आपका स्वागत है",
        description:
          "यह प्लेटफॉर्म महिलाओं को सीखने के अवसर, सरकारी योजनाएँ, छोटे व्यवसाय और अपने अधिकारों के बारे में जानकारी देता है।",
        icon: "🌸",
      },
      {
        title: "अपना अकाउंट बनाएँ",
        description:
          "अपना यूज़रनेम दर्ज करें और एक मजबूत पासवर्ड बनाएँ। पासवर्ड दोबारा दर्ज करें। अपना यूज़रनेम और पासवर्ड याद रखें। इन्हें किसी के साथ साझा न करें।",
        icon: "🔐",
      },
      {
        title: "होम पेज देखें",
        description:
          "होम पेज पर आपको EmpowerHer Connect की सभी सुविधाएँ मिलेंगी। अलग-अलग सेवाओं को देखने के लिए उनके आइकन पर क्लिक करें।",
        icon: "🏠",
      },
      {
        title: "लर्निंग सेंटर",
        description:
          "खेती, सिलाई, कंप्यूटर शिक्षा, डिजिटल भुगतान और छोटे व्यवसायों के बारे में उपयोगी शैक्षिक वीडियो देखें।",
        icon: "📚",
      },
      {
        title: "व्यवसाय के विचार",
        description:
          "सिलाई, टिफिन सेवा, अचार बनाना, डेयरी और हस्तशिल्प जैसे व्यवसायों के बारे में जानें।",
        icon: "💼",
      },
      {
        title: "सरकारी योजनाएँ",
        description:
          "सरकारी योजनाओं के लाभ, पात्रता और आवेदन प्रक्रिया के बारे में जानकारी प्राप्त करें।",
        icon: "🏛️",
      },
      {
        title: "महिलाओं के अधिकार",
        description:
          "समानता, हिंसा से सुरक्षा, कार्यस्थल के अधिकार, शिक्षा और सहायता सेवाओं के बारे में जानें।",
        icon: "⚖️",
      },
      {
        title: "वॉइस असिस्टेंट",
        description:
          "माइक्रोफोन का उपयोग करके अपने सवाल पूछें और जवाब प्राप्त करें। अब आप EmpowerHer Connect का उपयोग करने के लिए तैयार हैं!",
        icon: "🎤",
      },
    ],
    previous: "पीछे",
    next: "आगे",
    finish: "रजिस्ट्रेशन के लिए आगे बढ़ें",
    step: "स्क्रीन",
    of: "में से",
    finalMessage: "आप शुरू करने के लिए तैयार हैं!",
  },

  mr: {
    welcome: "EmpowerHer Connect मध्ये आपले स्वागत आहे!",
    subtitle: "शिका. प्रगती करा. स्वावलंबी व्हा.",
    steps: [
      {
        title: "EmpowerHer Connect मध्ये स्वागत आहे",
        description:
          "हे व्यासपीठ महिलांना शिक्षणाच्या संधी, सरकारी योजना, छोटे व्यवसाय आणि महिलांचे अधिकार यांची माहिती देते.",
        icon: "🌸",
      },
      {
        title: "तुमचे खाते तयार करा",
        description:
          "तुमचे वापरकर्तानाव टाका आणि मजबूत पासवर्ड तयार करा. पासवर्ड पुन्हा टाका. तुमचे वापरकर्तानाव आणि पासवर्ड लक्षात ठेवा. ते कोणालाही सांगू नका.",
        icon: "🔐",
      },
      {
        title: "मुख्यपृष्ठ पाहा",
        description:
          "मुख्यपृष्ठावर EmpowerHer Connect च्या सर्व सुविधा उपलब्ध आहेत. वेगवेगळ्या सेवा पाहण्यासाठी त्यांच्या चिन्हांवर क्लिक करा.",
        icon: "🏠",
      },
      {
        title: "शिक्षण केंद्र",
        description:
          "शेती, शिवणकाम, संगणक शिक्षण, डिजिटल पेमेंट आणि छोटे व्यवसाय याविषयी उपयुक्त शैक्षणिक व्हिडिओ पाहा.",
        icon: "📚",
      },
      {
        title: "व्यवसायाच्या कल्पना",
        description:
          "शिवणकाम, डब्बा सेवा, लोणचे तयार करणे, दुग्धव्यवसाय आणि हस्तकला यांसारख्या व्यवसायांची माहिती घ्या.",
        icon: "💼",
      },
      {
        title: "सरकारी योजना",
        description:
          "सरकारी योजनांचे फायदे, पात्रता आणि अर्ज करण्याची प्रक्रिया समजून घ्या.",
        icon: "🏛️",
      },
      {
        title: "महिलांचे अधिकार",
        description:
          "समानता, हिंसेपासून संरक्षण, कामाच्या ठिकाणचे अधिकार, शिक्षण आणि उपलब्ध मदत सेवांबद्दल जाणून घ्या.",
        icon: "⚖️",
      },
      {
        title: "व्हॉइस असिस्टंट",
        description:
          "मायक्रोफोन वापरून तुमचे प्रश्न विचारा आणि उत्तरे मिळवा. आता तुम्ही EmpowerHer Connect वापरण्यासाठी तयार आहात!",
        icon: "🎤",
      },
    ],
    previous: "मागे",
    next: "पुढे",
    finish: "नोंदणीसाठी पुढे जा",
    step: "स्क्रीन",
    of: "पैकी",
    finalMessage: "तुम्ही सुरुवात करण्यासाठी तयार आहात!",
  },
};

function TutorialPage() {
  const navigate = useNavigate();

  const language =
    localStorage.getItem("selectedLanguage") || "en";

  const content =
    tutorialContent[language] || tutorialContent.en;

  const [currentStep, setCurrentStep] = useState(0);

  const totalSteps = content.steps.length;
  const step = content.steps[currentStep];

  // Registered users should not see the tutorial again.
  useEffect(() => {
    if (localStorage.getItem("isRegistered") === "true") {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const goNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((previous) => previous + 1);
    } else {
      // Save tutorial completion before registration.
      localStorage.setItem(
        "onboardingTutorialCompleted",
        "true"
      );

      navigate("/register");
    }
  };

  const goPrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((previous) => previous - 1);
    }
  };

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="tutorial-page">
      <style>{`
        .tutorial-page {
          min-height: 100vh;
          padding: 30px 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #fff8f1, #fff0f6);
          font-family: Arial, sans-serif;
        }

        .tutorial-container {
          width: 100%;
          max-width: 850px;
        }

        .tutorial-header {
          text-align: center;
          margin-bottom: 25px;
        }

        .tutorial-logo {
          font-size: 48px;
          margin-bottom: 8px;
        }

        .tutorial-header h1 {
          color: #c8145a;
          font-size: 32px;
          margin: 0 0 10px;
        }

        .tutorial-header p {
          color: #55708f;
          font-size: 17px;
          margin: 0;
        }

        .tutorial-card {
          background: white;
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.07);
        }

        .progress-text {
          display: flex;
          justify-content: space-between;
          color: #55708f;
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .progress-track {
          height: 10px;
          background: #f2dce6;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 30px;
        }

        .progress-fill {
          height: 100%;
          background: #c8145a;
          border-radius: 20px;
          transition: width 0.3s ease;
        }

        .step-content {
          text-align: center;
          padding: 20px 10px 30px;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .step-icon {
          width: 125px;
          height: 125px;
          background: #fff0f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 65px;
          margin-bottom: 24px;
        }

        .step-content h2 {
          color: #c8145a;
          font-size: 27px;
          margin: 0 0 16px;
        }

        .step-content p {
          color: #44546a;
          font-size: 18px;
          line-height: 1.8;
          max-width: 680px;
          margin: 0 auto;
        }

        .tutorial-buttons {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-top: 20px;
        }

        .tutorial-button {
          min-height: 58px;
          padding: 14px 22px;
          border: none;
          border-radius: 14px;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }

        .tutorial-button:hover:not(:disabled) {
          transform: translateY(-2px);
        }

        .previous-button {
          background: #f4e7ed;
          color: #a80f4b;
        }

        .next-button {
          background: #c8145a;
          color: white;
          flex: 1;
        }

        .tutorial-button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .final-message {
          color: #21834a;
          font-weight: bold;
          font-size: 16px;
          text-align: center;
          margin-top: 22px;
        }

        @media(max-width: 600px) {
          .tutorial-page {
            padding: 20px 12px;
          }

          .tutorial-header h1 {
            font-size: 25px;
          }

          .tutorial-card {
            padding: 22px 16px;
          }

          .step-content {
            min-height: 300px;
          }

          .step-icon {
            width: 105px;
            height: 105px;
            font-size: 55px;
          }

          .step-content h2 {
            font-size: 22px;
          }

          .step-content p {
            font-size: 16px;
          }

          .tutorial-buttons {
            gap: 10px;
          }

          .tutorial-button {
            font-size: 14px;
            padding: 13px 12px;
          }
        }
      `}</style>

      <div className="tutorial-container">

        <header className="tutorial-header">
          <div className="tutorial-logo">🌸</div>
          <h1>{content.welcome}</h1>
          <p>{content.subtitle}</p>
        </header>

        <main className="tutorial-card">

          <div className="progress-text">
            <span>
              {content.step} {currentStep + 1} {content.of} {totalSteps}
            </span>

            <span>{Math.round(progress)}%</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <section className="step-content" key={currentStep}>
            <div className="step-icon">
              {step.icon}
            </div>

            <h2>{step.title}</h2>

            <p>{step.description}</p>
          </section>

          <div className="tutorial-buttons">

            <button
              className="tutorial-button previous-button"
              onClick={goPrevious}
              disabled={currentStep === 0}
            >
              ← {content.previous}
            </button>

            <button
              className="tutorial-button next-button"
              onClick={goNext}
            >
              {currentStep === totalSteps - 1
                ? content.finish
                : `${content.next} →`}
            </button>

          </div>

          {currentStep === totalSteps - 1 && (
            <div className="final-message">
              🌟 {content.finalMessage}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default TutorialPage;
