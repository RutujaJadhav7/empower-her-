
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const currentLanguage =
    localStorage.getItem("selectedLanguage") || "en";

  // Emergency Contacts
  const [showEmergencyContacts, setShowEmergencyContacts] =
    useState(false);

  const [contacts, setContacts] = useState([]);
  const [contactName, setContactName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [relationship, setRelationship] = useState("");

  // My Support
  const [showSupport, setShowSupport] = useState(false);

  // Read Aloud
  const [isReading, setIsReading] = useState(false);

  const languageNames = {
    en: "English",
    kn: "ಕನ್ನಡ",
    hi: "हिन्दी",
    mr: "मराठी"
  };

  const goToLanguage = () => {
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("isRegistered");
    navigate("/login", { replace: true });
  };

  // READ ALOUD FUNCTION
  const handleReadAloud = () => {
    if (!("speechSynthesis" in window)) {
      alert("Read Aloud is not supported in this browser.");
      return;
    }

    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    const content =
      document.querySelector(".home-container")?.innerText;

    if (!content) return;

    const languageCodes = {
      en: "en-IN",
      kn: "kn-IN",
      hi: "hi-IN",
      mr: "mr-IN"
    };

    const speech = new SpeechSynthesisUtterance(content);

    speech.lang = languageCodes[currentLanguage] || "en-IN";

    speech.onend = () => setIsReading(false);
    speech.onerror = () => setIsReading(false);

    window.speechSynthesis.speak(speech);
    setIsReading(true);
  };

  // SAVE EMERGENCY CONTACT
  const saveEmergencyContact = () => {
    if (!contactName.trim() || !phoneNumber.trim()) {
      alert("Please enter contact name and phone number.");
      return;
    }

    if (!/^\+?[0-9\s-]{7,15}$/.test(phoneNumber.trim())) {
      alert("Please enter a valid phone number.");
      return;
    }

    const newContact = {
      id: Date.now(),
      name: contactName.trim(),
      phone: phoneNumber.trim(),
      relationship: relationship.trim()
    };

    setContacts((previous) => [...previous, newContact]);

    setContactName("");
    setPhoneNumber("");
    setRelationship("");

    alert("Emergency contact saved successfully!");
  };

  const deleteContact = (id) => {
    setContacts((previous) =>
      previous.filter((contact) => contact.id !== id)
    );
  };

  // EXPLORE CARDS
  const exploreCards = [
    {
      icon: "📚",
      title: t("learn"),
      description: t("learnDescription"),
      path: "/learning"
    },
    {
      icon: "💼",
      title: t("businessIdeas"),
      description: t("businessDescription"),
      path: "/business"
    },
    {
      icon: "🏛️",
      title: t("governmentSchemes"),
      description: t("schemesDescription"),
      path: "/schemes"
    },
    {
      icon: "⚖️",
      title: t("womensRights"),
      description: t("rightsDescription"),
      path: "/rights"
    }
  ];

  // QUICK HELP CARDS
  const quickHelp = [
    {
      icon: "🔊",
      title:
        currentLanguage === "kn"
          ? "ಓದಿ ಕೇಳಿ"
          : currentLanguage === "hi"
          ? "पढ़कर सुनें"
          : currentLanguage === "mr"
          ? "मोठ्याने ऐका"
          : "Read Aloud"
    },
    {
      icon: "🎥",
      title:
        currentLanguage === "kn"
          ? "ವೀಡಿಯೊಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
          : currentLanguage === "hi"
          ? "वीडियो देखें"
          : currentLanguage === "mr"
          ? "व्हिडिओ पहा"
          : "Watch Videos"
    },
    {
      icon: "📞",
      title:
        currentLanguage === "kn"
          ? "ಸಹಾಯ ಪಡೆಯಿರಿ"
          : currentLanguage === "hi"
          ? "मदद पाएं"
          : currentLanguage === "mr"
          ? "मदत मिळवा"
          : "Get Help"
    },
    {
      icon: "❤️",
      title:
        currentLanguage === "kn"
          ? "ನನ್ನ ಸಹಾಯ"
          : currentLanguage === "hi"
          ? "मेरा समर्थन"
          : currentLanguage === "mr"
          ? "माझे समर्थन"
          : "My Support"
    }
  ];

  // QUICK HELP CLICK HANDLER
  const handleQuickHelp = (index) => {
    if (index === 0) {
      handleReadAloud();
    }

    else if (index === 1) {
      navigate("/learning");
    }

    else if (index === 2) {
      setShowEmergencyContacts((previous) => !previous);
      setShowSupport(false);
    }

    else if (index === 3) {
      setShowSupport((previous) => !previous);
      setShowEmergencyContacts(false);
    }
  };

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #fff8f1;
          color: #172033;
        }

        .home-page {
          min-height: 100vh;
          background: #fff8f1;
        }

        /* HEADER */

        .home-header {
          background: #c8145a;
          color: white;
          padding: 22px 6%;
        }

        .home-header-inner {
          max-width: 1200px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .brand-section {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .brand-logo {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
        }

        .brand-name {
          margin: 0;
          font-size: 26px;
          font-weight: 600;
        }

        .brand-tagline {
          margin: 4px 0 0;
          font-size: 14px;
          opacity: 0.9;
        }

        .language-button {
          border: 2px solid white;
          background: transparent;
          color: white;
          border-radius: 25px;
          padding: 11px 20px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }

        .language-button:hover {
          background: white;
          color: #c8145a;
        }

        /* MAIN */

        .home-container {
          max-width: 1200px;
          margin: auto;
          padding: 45px 30px 60px;
        }

        /* WELCOME */

        .welcome-section {
          margin-bottom: 35px;
        }

        .welcome-section h1 {
          margin: 0 0 12px;
          color: #172033;
          font-size: 38px;
          font-weight: 600;
        }

        .welcome-section h1 span {
          color: #c8145a;
        }

        .welcome-section p {
          margin: 7px 0;
          color: #58708b;
          font-size: 20px;
          line-height: 1.5;
        }

        /* VOICE CARD */

        .voice-card {
          background: linear-gradient(
            135deg,
            #c8145a,
            #e52a73
          );
          color: white;
          border-radius: 28px;
          padding: 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 45px;
          box-shadow: 0 10px 30px rgba(200, 20, 90, 0.20);
        }

        .voice-card-content {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .voice-card-icon {
          width: 70px;
          height: 70px;
          border-radius: 20px;
          background: rgba(255,255,255,0.18);
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 38px;
          flex-shrink: 0;
        }

        .voice-card h2 {
          margin: 0 0 7px;
          font-size: 27px;
        }

        .voice-card p {
          margin: 0;
          font-size: 17px;
          opacity: 0.95;
        }

        .voice-card-button {
          border: none;
          background: white;
          color: #c8145a;
          border-radius: 15px;
          padding: 17px 25px;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          white-space: nowrap;
          transition: 0.2s;
        }

        .voice-card-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.15);
        }

        /* SECTION TITLE */

        .section-title {
          margin: 0 0 25px;
          font-size: 28px;
          color: #172033;
        }

        /* EXPLORE GRID */

        .explore-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
          margin-bottom: 50px;
        }

        .explore-card {
          background: white;
          border: 1px solid #f4d4e2;
          border-radius: 24px;
          padding: 28px 22px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .explore-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 22px rgba(0,0,0,0.09);
        }

        .explore-icon {
          font-size: 48px;
          margin-bottom: 18px;
        }

        .explore-card h3 {
          margin: 0 0 10px;
          color: #172033;
          font-size: 21px;
        }

        .explore-card p {
          margin: 0 0 18px;
          color: #58708b;
          font-size: 16px;
          line-height: 1.45;
          min-height: 46px;
        }

        .open-link {
          color: #c8145a;
          font-size: 16px;
          font-weight: bold;
        }

        /* QUICK HELP */

        .quick-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .quick-card {
          background: white;
          border: 1px solid #f4d4e2;
          border-radius: 20px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: 0.2s;
        }

        .quick-card:hover {
          background: #fff0f6;
          transform: translateY(-3px);
        }

        .quick-icon {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .quick-card span {
          display: block;
          color: #435a73;
          font-size: 16px;
          font-weight: 600;
        }

        /* EMERGENCY CONTACTS AND SUPPORT */

        .help-panel {
          margin-top: 25px;
          padding: 25px;
          background: white;
          border: 1px solid #f4d4e2;
          border-radius: 20px;
        }

        .help-panel h2 {
          margin-top: 0;
          color: #172033;
        }

        .help-description {
          color: #58708b;
          font-size: 16px;
          line-height: 1.5;
        }

        .emergency-input {
          display: block;
          width: 100%;
          padding: 14px;
          margin: 12px 0;
          border: 1px solid #e6cbd7;
          border-radius: 10px;
          font-size: 16px;
          outline-color: #c8145a;
        }

        .emergency-save {
          width: 100%;
          padding: 15px;
          margin-top: 8px;
          background: #c8145a;
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
        }

        .emergency-save:hover {
          background: #a90f4b;
        }

        .contact-item {
          padding: 15px;
          margin-top: 15px;
          border: 1px solid #f4d4e2;
          border-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .contact-item p {
          margin-bottom: 0;
          color: #58708b;
        }

        .contact-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .call-link {
          color: #087443;
          font-weight: bold;
          text-decoration: none;
        }

        .delete-contact {
          border: none;
          background: #fff0f0;
          color: #b42318;
          padding: 9px 13px;
          border-radius: 8px;
          cursor: pointer;
        }

        /* FOOTER */

        .home-footer {
          text-align: center;
          padding: 25px;
          border-top: 1px solid #f2dce5;
          color: #71849a;
        }

        .footer-message {
          margin: 0 0 8px;
          color: #c8145a;
          font-size: 18px;
          font-weight: 500;
        }

        .footer-name {
          margin: 0;
          font-size: 14px;
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .explore-grid,
          .quick-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .home-header {
            padding: 18px 20px;
          }

          .home-header-inner {
            align-items: flex-start;
          }

          .brand-name {
            font-size: 21px;
          }

          .brand-logo {
            width: 45px;
            height: 45px;
            font-size: 25px;
          }

          .language-button {
            padding: 9px 13px;
            font-size: 14px;
          }

          .home-container {
            padding: 30px 18px 45px;
          }

          .welcome-section h1 {
            font-size: 30px;
          }

          .welcome-section p {
            font-size: 17px;
          }

          .voice-card {
            flex-direction: column;
            align-items: stretch;
            padding: 25px;
          }

          .voice-card-content {
            align-items: flex-start;
          }

          .voice-card h2 {
            font-size: 23px;
          }

          .voice-card-button {
            width: 100%;
          }

          .explore-grid {
            grid-template-columns: 1fr;
          }

          .quick-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .section-title {
            font-size: 25px;
          }

          .contact-item {
            align-items: flex-start;
            flex-direction: column;
          }
        }

      `}</style>

      <div className="home-page">

        {/* HEADER */}

        <header className="home-header">
          <div className="home-header-inner">

            <div className="brand-section">

              <div className="brand-logo">
                🌸
              </div>

              <div>
                <h2 className="brand-name">
                  {t("appName")}
                </h2>

                <p className="brand-tagline">
                  {t("tagline")}
                </p>
              </div>

            </div>

            <div style={{ display: "flex", gap: "10px" }}>

              <button
                className="language-button"
                onClick={goToLanguage}
              >
                🌐 {languageNames[currentLanguage]}
              </button>

              <button
                className="language-button"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>

            </div>

          </div>
        </header>

        {/* MAIN */}

        <main className="home-container">

          {/* WELCOME */}

          <section className="welcome-section">

            <h1>
              {currentLanguage === "kn"
                ? "ನಮಸ್ಕಾರ!"
                : currentLanguage === "hi"
                ? "नमस्ते!"
                : currentLanguage === "mr"
                ? "नमस्कार!"
                : "Hello!"}{" "}
              <span>👋</span>
            </h1>

            <p>
              {currentLanguage === "kn"
                ? "ಇಂದು ನೀವು ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?"
                : currentLanguage === "hi"
                ? "आज आप क्या करना चाहती हैं?"
                : currentLanguage === "mr"
                ? "आज तुम्हाला काय करायचे आहे?"
                : "What would you like to do today?"}
            </p>

            <p>
              {currentLanguage === "kn"
                ? "ನೀವು ಟ್ಯಾಪ್ ಮಾಡಬಹುದು, ಕೇಳಬಹುದು, ವೀಕ್ಷಿಸಬಹುದು ಅಥವಾ ಮಾತನಾಡಬಹುದು."
                : currentLanguage === "hi"
                ? "आप टैप, सुन, देख या बोल सकती हैं।"
                : currentLanguage === "mr"
                ? "तुम्ही टॅप करू शकता, ऐकू शकता, पाहू शकता किंवा बोलू शकता."
                : "You can tap, listen, watch or speak."}
            </p>

          </section>

          {/* VOICE ASSISTANT */}

          <section className="voice-card">

            <div className="voice-card-content">

              <div className="voice-card-icon">
                🎤
              </div>

              <div>

                <h2>
                  {t("askVoiceAssistant")}
                </h2>

                <p>
                  {currentLanguage === "kn"
                    ? "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಮಾತನಾಡಿ"
                    : currentLanguage === "hi"
                    ? "अपनी भाषा में टैप करें और बोलें"
                    : currentLanguage === "mr"
                    ? "तुमच्या भाषेत टॅप करा आणि बोला"
                    : "Tap and speak in your language"}
                </p>

              </div>

            </div>

            <button
              className="voice-card-button"
              onClick={() => navigate("/voice")}
            >
              🎤{" "}
              {currentLanguage === "kn"
                ? "ಮಾತನಾಡಿ"
                : currentLanguage === "hi"
                ? "बोलें"
                : currentLanguage === "mr"
                ? "बोला"
                : "Speak"}
            </button>

          </section>

          {/* EXPLORE */}

          <section>

            <h2 className="section-title">
              {currentLanguage === "kn"
                ? "ಅನ್ವೇಷಿಸಿ"
                : currentLanguage === "hi"
                ? "देखें"
                : currentLanguage === "mr"
                ? "पहा"
                : "Explore"}
            </h2>

            <div className="explore-grid">

              {exploreCards.map((card) => (

                <div
                  key={card.path}
                  className="explore-card"
                  onClick={() => navigate(card.path)}
                >

                  <div className="explore-icon">
                    {card.icon}
                  </div>

                  <h3>
                    {card.title}
                  </h3>

                  <p>
                    {card.description}
                  </p>

                  <span className="open-link">
                    {currentLanguage === "kn"
                      ? "ತೆರೆಯಿರಿ →"
                      : currentLanguage === "hi"
                      ? "खोलें →"
                      : currentLanguage === "mr"
                      ? "उघडा →"
                      : "Open →"}
                  </span>

                </div>

              ))}

            </div>

          </section>

          {/* QUICK HELP */}

          <section>

            <h2 className="section-title">
              {currentLanguage === "kn"
                ? "ತ್ವರಿತ ಸಹಾಯ"
                : currentLanguage === "hi"
                ? "त्वरित सहायता"
                : currentLanguage === "mr"
                ? "त्वरित मदत"
                : "Quick Help"}
            </h2>

            <div className="quick-grid">

              {quickHelp.map((item, index) => (

                <div
                  className="quick-card"
                  key={item.title}
                  onClick={() => handleQuickHelp(index)}
                >

                  <div className="quick-icon">
                    {item.icon}
                  </div>

                  <span>
                    {index === 0 && isReading
                      ? "Stop Reading"
                      : item.title}
                  </span>

                </div>

              ))}

            </div>

            {/* GET HELP - EMERGENCY CONTACTS */}

            {showEmergencyContacts && (

              <section className="help-panel">

                <h2>📞 Emergency Contacts</h2>

                <p className="help-description">
                  Your safety matters. Add people you trust.
                  Save the phone numbers of family members
                  or trusted people you can contact during
                  an emergency.
                </p>

                <input
                  className="emergency-input"
                  type="text"
                  placeholder="Contact name"
                  value={contactName}
                  onChange={(e) =>
                    setContactName(e.target.value)
                  }
                />

                <input
                  className="emergency-input"
                  type="tel"
                  placeholder="Phone number"
                  value={phoneNumber}
                  onChange={(e) =>
                    setPhoneNumber(e.target.value)
                  }
                />

                <input
                  className="emergency-input"
                  type="text"
                  placeholder="Relationship (Family, Friend, etc.)"
                  value={relationship}
                  onChange={(e) =>
                    setRelationship(e.target.value)
                  }
                />

                <button
                  className="emergency-save"
                  onClick={saveEmergencyContact}
                >
                  + Save Emergency Contact
                </button>

                {contacts.map((contact) => (

                  <div
                    className="contact-item"
                    key={contact.id}
                  >

                    <div>
                      <strong>{contact.name}</strong>

                      <p>
                        {contact.phone}
                        {contact.relationship
                          ? ` — ${contact.relationship}`
                          : ""}
                      </p>
                    </div>

                    <div className="contact-actions">

                      <a
                        className="call-link"
                        href={`tel:${contact.phone}`}
                      >
                        📞 Call
                      </a>

                      <button
                        className="delete-contact"
                        onClick={() => deleteContact(contact.id)}
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                ))}

              </section>

            )}

            {/* MY SUPPORT */}

            {showSupport && (

              <section className="help-panel">

                <h2>❤️ My Support</h2>

                <p className="help-description">
                  You are not alone. Help is available whenever
                  you need it.
                </p>

                <div className="contact-item">

                  <div>
                    <strong>Emergency Helpline</strong>
                    <p>112 – Emergency assistance in India</p>
                  </div>

                  <a
                    className="call-link"
                    href="tel:112"
                  >
                    📞 Call
                  </a>

                </div>

                <div className="contact-item">

                  <div>
                    <strong>Women Helpline</strong>
                    <p>181 – Women in distress helpline</p>
                  </div>

                  <a
                    className="call-link"
                    href="tel:181"
                  >
                    📞 Call
                  </a>

                </div>

                <div className="contact-item">

                  <div>
                    <strong>Sakhi AI Assistant</strong>

                    <p>
                      Ask questions about education,
                      government schemes and opportunities.
                    </p>
                  </div>

                  <button
                    className="emergency-save"
                    onClick={() => navigate("/voice")}
                  >
                    Open Sakhi AI
                  </button>

                </div>

                <div className="contact-item">

                  <div>
                    <strong>My Emergency Contacts</strong>

                    <p>
                      View the trusted contacts you have added.
                    </p>
                  </div>

                  <button
                    className="emergency-save"
                    onClick={() => {
                      setShowSupport(false);
                      setShowEmergencyContacts(true);
                    }}
                  >
                    View Contacts
                  </button>

                </div>

              </section>

            )}

          </section>

        </main>

        {/* FOOTER */}

        <footer className="home-footer">

          <p className="footer-message">
            🌸{" "}
            {currentLanguage === "kn"
              ? "ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಆಯ್ಕೆಗಳು. ನಿಮ್ಮ ಭವಿಷ್ಯ."
              : currentLanguage === "hi"
              ? "आपकी आवाज़। आपकी पसंद। आपका भविष्य।"
              : currentLanguage === "mr"
              ? "तुमचा आवाज. तुमच्या निवडी. तुमचे भविष्य."
              : "Your voice. Your choices. Your future."}
          </p>

          <p className="footer-name">
            {t("appName")}
          </p>

        </footer>

      </div>
    </>
  );
}

export default HomePage;
