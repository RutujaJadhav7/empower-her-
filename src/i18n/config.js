import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      // APP
      appName: "EmpowerHer Connect",
      tagline: "Learn • Grow • Empower",

      // NAVIGATION
      home: "Home",
      learning: "Learning",
      businessIdeas: "Business Ideas",
      schemes: "Government Schemes",
      rights: "Women's Rights",
      voiceAssistant: "Voice Assistant",

      // COMMON
      chooseLanguage: "Choose Your Language",
      continue: "Continue",
      back: "Back",
      view: "View",
      listen: "Listen",
      stop: "Stop",
      watchVideo: "Watch Video",
      close: "Close",
      next: "Next",
      previous: "Previous",
      submit: "Submit",

      // HOME
      welcome: "Welcome",
      explore: "Explore",
      quickHelp: "Quick Help",

      learn: "Learn",
      learnDescription:
        "Learn useful skills through simple videos and lessons.",

      businessDescription:
        "Explore simple business ideas you can start.",

      governmentSchemes: "Government Schemes",
      schemesDescription:
        "Find government schemes that may help you and your family.",

      womensRights: "Women's Rights",
      rightsDescription:
        "Know your rights and understand how to stay safe.",

      askVoiceAssistant: "Ask Voice Assistant",

      // LEARNING
      learningTitle: "Learning",
      learningIntro:
        "Learn useful skills through simple videos.",

      learnAtYourOwnPace: "Learn at your own pace",
      learningDescription:
        "Watch simple videos and learn skills that can help you study, work or start a small business.",

      all: "All",
      beginner: "Beginner",
      advanced: "Advanced",

      farming: "Farming",
      tailoring: "Tailoring",
      computer: "Computer",
      business: "Business",

      basicFarming: "Basic Farming Skills",
      basicFarmingDescription:
        "Learn basic organic farming methods.",

      basicTailoring: "Basic Tailoring",
      basicTailoringDescription:
        "Learn the basics of cutting and stitching.",

      computerBasics: "Computer Basics",
      computerBasicsDescription:
        "Learn basic computer skills step by step.",

      smallBusiness: "Small Business",
      smallBusinessDescription:
        "Learn how to start and manage a small business.",

      digitalPayments: "Digital Payments",
      digitalPaymentsDescription:
        "Learn how to make safe digital payments.",

      kitchenGardening: "Kitchen Gardening",
      kitchenGardeningDescription:
        "Learn simple ways to grow vegetables at home.",

      // BUSINESS
      businessIdeasTitle: "Business Ideas",
      businessIdeasIntro:
        "Explore simple business ideas you can start.",

      tailoringBusiness: "Tailoring Work",
      tailoringBusinessDescription:
        "Start a tailoring business from home using basic sewing skills.",

      tiffinService: "Tiffin Service",
      tiffinServiceDescription:
        "Prepare and deliver homemade food to nearby customers.",

      pickleMaking: "Pickle Making",
      pickleMakingDescription:
        "Make and sell homemade pickles using traditional recipes.",

      dairyBusiness: "Dairy Business",
      dairyBusinessDescription:
        "Start a small dairy business by selling milk and dairy products.",

      handicrafts: "Handicrafts",
      handicraftsDescription:
        "Create and sell handmade products such as bags and decorations.",

      kitchenGarden: "Kitchen Garden",
      kitchenGardenDescription:
        "Grow vegetables and herbs at home and sell extra produce.",

      // SCHEMES
      governmentSchemesTitle: "Government Schemes",
      schemesIntro:
        "Find schemes that may help you and your family.",

      pmKisan: "PM-KISAN",
      pmKisanDescription:
        "Financial support for eligible farmers.",

      ayushmanBharat: "Ayushman Bharat",
      ayushmanDescription:
        "Health coverage for eligible families.",

      pmUjjwala: "PM Ujjwala Yojana",
      ujjwalaDescription:
        "LPG connection support for eligible families.",

      pmAwas: "PM Awas Yojana",
      awasDescription:
        "Housing support for eligible families.",

      // PM KISAN
      benefit: "Benefit",
      pmKisanBenefit: "Up to ₹6,000 per year",

      whoCanApply: "Who can apply?",
      farmerRequirement: "You should be a farmer.",
      schemeConditions:
        "You should meet the scheme conditions.",
      validDetails:
        "You should have valid identification and bank details.",

      documentsRequired: "Documents Required",
      aadhaar: "Aadhaar card",
      bankAccount: "Bank account details",
      landRecords: "Land records",

      howToApply: "How to Apply",
      applyStep1: "Visit the official PM-KISAN website.",
      applyStep2: "Register using your required details.",
      applyStep3: "Submit the application.",
      applyStep4: "Check your application status.",

      listenHowToApply: "Listen to How to Apply",

      // RIGHTS
      womensRightsTitle: "Women's Rights",
      rightsIntro:
        "Know your rights and learn how to stay safe.",

      equalityRight: "Right to Equality",
      equalityDescription:
        "Every woman has the right to equal treatment and equal opportunities.",

      violenceProtection: "Protection from Violence",
      violenceDescription:
        "Women have the right to live safely and seek help against violence.",

      workplaceRights: "Workplace Rights",
      workplaceDescription:
        "Women have the right to a safe and respectful workplace.",

      educationRight: "Right to Education",
      educationDescription:
        "Every woman and girl has the right to education.",

      // VOICE
      voiceAssistantTitle: "Voice Assistant",
      tapMicrophone: "Tap the microphone and speak",
      listening: "Listening...",
      speakNow: "Speak now",
      youSaid: "You said",
      listenToAnswer: "Listen to answer",

      voiceWelcome:
        "Hello! I am your EmpowerHer Connect assistant. How can I help you?",

      voiceSchemes:
        "You can explore government schemes such as PM-KISAN, Ayushman Bharat, PM Ujjwala Yojana and PM Awas Yojana.",

      voiceBusiness:
        "You can explore business ideas such as tailoring, tiffin service, pickle making, dairy business and handicrafts.",

      voiceLearning:
        "You can learn farming, tailoring, computer skills, digital payments and small business skills.",

      voiceRights:
        "You can learn about women's rights, protection from violence, workplace rights and the right to education."
    }
  },

  kn: {
    translation: {
      appName: "ಎಂಪವರ್‌ಹರ್ ಕನೆಕ್ಟ್",
      tagline: "ಕಲಿಯಿರಿ • ಬೆಳೆಯಿರಿ • ಸಬಲರಾಗಿರಿ",

      home: "ಮುಖಪುಟ",
      learning: "ಕಲಿಕೆ",
      businessIdeas: "ವ್ಯಾಪಾರ ಕಲ್ಪನೆಗಳು",
      schemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
      rights: "ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳು",
      voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",

      chooseLanguage: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      continue: "ಮುಂದುವರಿಸಿ",
      back: "ಹಿಂದೆ",
      view: "ನೋಡಿ",
      listen: "ಕೇಳಿ",
      stop: "ನಿಲ್ಲಿಸಿ",
      watchVideo: "ವೀಡಿಯೊ ವೀಕ್ಷಿಸಿ",
      close: "ಮುಚ್ಚಿ",
      next: "ಮುಂದೆ",
      previous: "ಹಿಂದೆ",
      submit: "ಸಲ್ಲಿಸಿ",

      welcome: "ಸ್ವಾಗತ",
      explore: "ಅನ್ವೇಷಿಸಿ",
      quickHelp: "ತ್ವರಿತ ಸಹಾಯ",

      learn: "ಕಲಿಯಿರಿ",
      learnDescription:
        "ಸರಳ ವೀಡಿಯೊಗಳು ಮತ್ತು ಪಾಠಗಳ ಮೂಲಕ ಉಪಯುಕ್ತ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ.",

      businessDescription:
        "ನೀವು ಪ್ರಾರಂಭಿಸಬಹುದಾದ ಸರಳ ವ್ಯಾಪಾರ ಕಲ್ಪನೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",

      governmentSchemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
      schemesDescription:
        "ನಿಮಗೆ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಸಹಾಯವಾಗಬಹುದಾದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.",

      womensRights: "ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳು",
      rightsDescription:
        "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಲು ತಿಳಿದುಕೊಳ್ಳಿ.",

      askVoiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕರನ್ನು ಕೇಳಿ",

      learningTitle: "ಕಲಿಕೆ",
      learningIntro:
        "ಸರಳ ವೀಡಿಯೊಗಳ ಮೂಲಕ ಉಪಯುಕ್ತ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ.",

      learnAtYourOwnPace: "ನಿಮ್ಮ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಕಲಿಯಿರಿ",
      learningDescription:
        "ನಿಮ್ಮ ಓದು, ಕೆಲಸ ಅಥವಾ ಸಣ್ಣ ವ್ಯಾಪಾರಕ್ಕೆ ಸಹಾಯವಾಗುವ ಕೌಶಲ್ಯಗಳನ್ನು ಸರಳ ವೀಡಿಯೊಗಳ ಮೂಲಕ ಕಲಿಯಿರಿ.",

      all: "ಎಲ್ಲಾ",
      beginner: "ಆರಂಭಿಕ",
      advanced: "ಮುಂದುವರಿದ",

      farming: "ಕೃಷಿ",
      tailoring: "ಹೊಲಿಗೆ",
      computer: "ಕಂಪ್ಯೂಟರ್",
      business: "ವ್ಯಾಪಾರ",

      basicFarming: "ಮೂಲಭೂತ ಕೃಷಿ ಕೌಶಲ್ಯಗಳು",
      basicFarmingDescription:
        "ಮೂಲಭೂತ ಸಾವಯವ ಕೃಷಿ ವಿಧಾನಗಳನ್ನು ಕಲಿಯಿರಿ.",

      basicTailoring: "ಮೂಲಭೂತ ಹೊಲಿಗೆ",
      basicTailoringDescription:
        "ಕತ್ತರಿಸುವುದು ಮತ್ತು ಹೊಲಿಯುವ ಮೂಲಭೂತ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ.",

      computerBasics: "ಕಂಪ್ಯೂಟರ್ ಮೂಲಭೂತಗಳು",
      computerBasicsDescription:
        "ಹಂತ ಹಂತವಾಗಿ ಮೂಲಭೂತ ಕಂಪ್ಯೂಟರ್ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ.",

      smallBusiness: "ಸಣ್ಣ ವ್ಯಾಪಾರ",
      smallBusinessDescription:
        "ಸಣ್ಣ ವ್ಯಾಪಾರವನ್ನು ಹೇಗೆ ಪ್ರಾರಂಭಿಸಿ ನಿರ್ವಹಿಸಬೇಕು ಎಂಬುದನ್ನು ಕಲಿಯಿರಿ.",

      digitalPayments: "ಡಿಜಿಟಲ್ ಪಾವತಿಗಳು",
      digitalPaymentsDescription:
        "ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಪಾವತಿಗಳನ್ನು ಹೇಗೆ ಮಾಡುವುದು ಎಂದು ಕಲಿಯಿರಿ.",

      kitchenGardening: "ಮನೆಯ ತೋಟಗಾರಿಕೆ",
      kitchenGardeningDescription:
        "ಮನೆಯಲ್ಲಿ ತರಕಾರಿಗಳನ್ನು ಬೆಳೆಸುವ ಸರಳ ವಿಧಾನಗಳನ್ನು ಕಲಿಯಿರಿ.",

      businessIdeasTitle: "ವ್ಯಾಪಾರ ಕಲ್ಪನೆಗಳು",
      businessIdeasIntro:
        "ನೀವು ಪ್ರಾರಂಭಿಸಬಹುದಾದ ಸರಳ ವ್ಯಾಪಾರ ಕಲ್ಪನೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",

      tailoringBusiness: "ಹೊಲಿಗೆ ಕೆಲಸ",
      tailoringBusinessDescription:
        "ಮೂಲಭೂತ ಹೊಲಿಗೆ ಕೌಶಲ್ಯಗಳನ್ನು ಬಳಸಿ ಮನೆಯಿಂದಲೇ ಹೊಲಿಗೆ ವ್ಯವಹಾರವನ್ನು ಪ್ರಾರಂಭಿಸಿ.",

      tiffinService: "ಟಿಫಿನ್ ಸೇವೆ",
      tiffinServiceDescription:
        "ಮನೆಯಲ್ಲಿ ತಯಾರಿಸಿದ ಆಹಾರವನ್ನು ಹತ್ತಿರದ ಗ್ರಾಹಕರಿಗೆ ತಯಾರಿಸಿ ತಲುಪಿಸಿ.",

      pickleMaking: "ಉಪ್ಪಿನಕಾಯಿ ತಯಾರಿಕೆ",
      pickleMakingDescription:
        "ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳಿಂದ ಮನೆಯಲ್ಲಿ ಉಪ್ಪಿನಕಾಯಿ ತಯಾರಿಸಿ ಮಾರಾಟ ಮಾಡಿ.",

      dairyBusiness: "ಹಾಲಿನ ವ್ಯಾಪಾರ",
      dairyBusinessDescription:
        "ಹಾಲು ಮತ್ತು ಹಾಲಿನ ಉತ್ಪನ್ನಗಳನ್ನು ಮಾರಾಟ ಮಾಡುವ ಸಣ್ಣ ಹಾಲಿನ ವ್ಯಾಪಾರವನ್ನು ಪ್ರಾರಂಭಿಸಿ.",

      handicrafts: "ಕರಕುಶಲ ವಸ್ತುಗಳು",
      handicraftsDescription:
        "ಚೀಲಗಳು, ಅಲಂಕಾರ ವಸ್ತುಗಳು ಮತ್ತು ಇತರ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ವಸ್ತುಗಳನ್ನು ತಯಾರಿಸಿ ಮಾರಾಟ ಮಾಡಿ.",

      kitchenGarden: "ಮನೆಯ ತೋಟ",
      kitchenGardenDescription:
        "ಮನೆಯಲ್ಲಿ ತರಕಾರಿಗಳು ಮತ್ತು ಸೊಪ್ಪುಗಳನ್ನು ಬೆಳೆಸಿ ಹೆಚ್ಚುವರಿ ಉತ್ಪನ್ನಗಳನ್ನು ಮಾರಾಟ ಮಾಡಿ.",

      governmentSchemesTitle: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
      schemesIntro:
        "ನಿಮಗೆ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಸಹಾಯವಾಗಬಹುದಾದ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.",

      pmKisan: "PM-KISAN",
      pmKisanDescription:
        "ಅರ್ಹ ರೈತರಿಗೆ ಆರ್ಥಿಕ ಸಹಾಯ.",

      ayushmanBharat: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್",
      ayushmanDescription:
        "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಆರೋಗ್ಯ ರಕ್ಷಣೆ.",

      pmUjjwala: "PM ಉಜ್ವಲ ಯೋಜನೆ",
      ujjwalaDescription:
        "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ LPG ಸಂಪರ್ಕದ ಸಹಾಯ.",

      pmAwas: "PM ಆವಾಸ್ ಯೋಜನೆ",
      awasDescription:
        "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಮನೆ ನಿರ್ಮಾಣದ ಸಹಾಯ.",

      benefit: "ಪ್ರಯೋಜನ",
      pmKisanBenefit: "ವರ್ಷಕ್ಕೆ ₹6,000 ವರೆಗೆ",

      whoCanApply: "ಯಾರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು?",
      farmerRequirement: "ನೀವು ರೈತರಾಗಿರಬೇಕು.",
      schemeConditions:
        "ನೀವು ಯೋಜನೆಯ ನಿಯಮಗಳನ್ನು ಪೂರೈಸಬೇಕು.",
      validDetails:
        "ನಿಮ್ಮ ಮಾನ್ಯ ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳು ಇರಬೇಕು.",

      documentsRequired: "ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು",
      aadhaar: "ಆಧಾರ್ ಕಾರ್ಡ್",
      bankAccount: "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು",
      landRecords: "ಭೂ ದಾಖಲೆಗಳು",

      howToApply: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?",
      applyStep1: "ಅಧಿಕೃತ PM-KISAN ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",
      applyStep2: "ಅಗತ್ಯ ವಿವರಗಳನ್ನು ಬಳಸಿ ನೋಂದಣಿ ಮಾಡಿ.",
      applyStep3: "ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ.",
      applyStep4: "ನಿಮ್ಮ ಅರ್ಜಿಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",

      listenHowToApply: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನವನ್ನು ಕೇಳಿ",

      womensRightsTitle: "ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳು",
      rightsIntro:
        "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಲು ಕಲಿಯಿರಿ.",

      equalityRight: "ಸಮಾನತೆಯ ಹಕ್ಕು",
      equalityDescription:
        "ಪ್ರತಿಯೊಬ್ಬ ಮಹಿಳೆಯಿಗೂ ಸಮಾನ ಗೌರವ ಮತ್ತು ಸಮಾನ ಅವಕಾಶಗಳ ಹಕ್ಕಿದೆ.",

      violenceProtection: "ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣೆ",
      violenceDescription:
        "ಮಹಿಳೆಯರಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಬದುಕುವ ಮತ್ತು ಹಿಂಸೆಯ ವಿರುದ್ಧ ಸಹಾಯ ಪಡೆಯುವ ಹಕ್ಕಿದೆ.",

      workplaceRights: "ಕೆಲಸದ ಸ್ಥಳದ ಹಕ್ಕುಗಳು",
      workplaceDescription:
        "ಮಹಿಳೆಯರಿಗೆ ಸುರಕ್ಷಿತ ಮತ್ತು ಗೌರವಯುತ ಕೆಲಸದ ಸ್ಥಳದ ಹಕ್ಕಿದೆ.",

      educationRight: "ಶಿಕ್ಷಣದ ಹಕ್ಕು",
      educationDescription:
        "ಪ್ರತಿಯೊಬ್ಬ ಮಹಿಳೆ ಮತ್ತು ಹುಡುಗಿಗೂ ಶಿಕ್ಷಣ ಪಡೆಯುವ ಹಕ್ಕಿದೆ.",

      voiceAssistantTitle: "ಧ್ವನಿ ಸಹಾಯಕ",
      tapMicrophone: "ಮೈಕ್ರೊಫೋನ್ ಒತ್ತಿ ಮಾತನಾಡಿ",
      listening: "ಕೇಳಲಾಗುತ್ತಿದೆ...",
      speakNow: "ಈಗ ಮಾತನಾಡಿ",
      youSaid: "ನೀವು ಹೇಳಿದ್ದು",
      listenToAnswer: "ಉತ್ತರವನ್ನು ಕೇಳಿ",

      voiceWelcome:
        "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಎಂಪವರ್‌ಹರ್ ಕನೆಕ್ಟ್ ಸಹಾಯಕ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",

      voiceSchemes:
        "ನೀವು PM-KISAN, ಆಯುಷ್ಮಾನ್ ಭಾರತ್, PM ಉಜ್ವಲ ಯೋಜನೆ ಮತ್ತು PM ಆವಾಸ್ ಯೋಜನೆಯಂತಹ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ನೋಡಬಹುದು.",

      voiceBusiness:
        "ನೀವು ಹೊಲಿಗೆ, ಟಿಫಿನ್ ಸೇವೆ, ಉಪ್ಪಿನಕಾಯಿ ತಯಾರಿಕೆ, ಹಾಲಿನ ವ್ಯಾಪಾರ ಮತ್ತು ಕರಕುಶಲ ವಸ್ತುಗಳಂತಹ ವ್ಯಾಪಾರ ಕಲ್ಪನೆಗಳನ್ನು ನೋಡಬಹುದು.",

      voiceLearning:
        "ನೀವು ಕೃಷಿ, ಹೊಲಿಗೆ, ಕಂಪ್ಯೂಟರ್ ಕೌಶಲ್ಯಗಳು, ಡಿಜಿಟಲ್ ಪಾವತಿಗಳು ಮತ್ತು ಸಣ್ಣ ವ್ಯಾಪಾರದ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಬಹುದು.",

      voiceRights:
        "ನೀವು ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳು, ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣೆ, ಕೆಲಸದ ಸ್ಥಳದ ಹಕ್ಕುಗಳು ಮತ್ತು ಶಿಕ್ಷಣದ ಹಕ್ಕಿನ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಬಹುದು."
    }
  },

  hi: {
    translation: {
      appName: "एम्पॉवरहर कनेक्ट",
      tagline: "सीखें • बढ़ें • सशक्त बनें",

      home: "होम",
      learning: "सीखें",
      businessIdeas: "व्यवसाय के विचार",
      schemes: "सरकारी योजनाएँ",
      rights: "महिलाओं के अधिकार",
      voiceAssistant: "वॉइस असिस्टेंट",

      chooseLanguage: "अपनी भाषा चुनें",
      continue: "जारी रखें",
      back: "वापस",
      view: "देखें",
      listen: "सुनें",
      stop: "रोकें",
      watchVideo: "वीडियो देखें",
      close: "बंद करें",
      next: "आगे",
      previous: "पिछला",
      submit: "जमा करें",

      welcome: "स्वागत है",
      explore: "जानें",
      quickHelp: "त्वरित सहायता",

      learn: "सीखें",
      learnDescription:
        "सरल वीडियो और पाठों के माध्यम से उपयोगी कौशल सीखें.",

      businessDescription:
        "ऐसे आसान व्यवसाय के विचार जानें जिन्हें आप शुरू कर सकती हैं.",

      governmentSchemes: "सरकारी योजनाएँ",
      schemesDescription:
        "ऐसी सरकारी योजनाएँ खोजें जो आपके और आपके परिवार के लिए मददगार हो सकती हैं.",

      womensRights: "महिलाओं के अधिकार",
      rightsDescription:
        "अपने अधिकारों को जानें और सुरक्षित रहने के तरीके समझें.",

      askVoiceAssistant: "वॉइस असिस्टेंट से पूछें",

      learningTitle: "सीखें",
      learningIntro:
        "सरल वीडियो के माध्यम से उपयोगी कौशल सीखें.",

      learnAtYourOwnPace: "अपनी सुविधा के अनुसार सीखें",
      learningDescription:
        "ऐसे कौशल सीखें जो आपकी पढ़ाई, काम या छोटा व्यवसाय शुरू करने में मदद कर सकते हैं.",

      all: "सभी",
      beginner: "शुरुआती",
      advanced: "उन्नत",

      farming: "खेती",
      tailoring: "सिलाई",
      computer: "कंप्यूटर",
      business: "व्यवसाय",

      basicFarming: "खेती की मूल बातें",
      basicFarmingDescription:
        "जैविक खेती की मूल बातें सीखें.",

      basicTailoring: "सिलाई की मूल बातें",
      basicTailoringDescription:
        "कपड़े काटने और सिलाई करने की मूल बातें सीखें.",

      computerBasics: "कंप्यूटर की मूल बातें",
      computerBasicsDescription:
        "चरण-दर-चरण कंप्यूटर की मूल बातें सीखें.",

      smallBusiness: "छोटा व्यवसाय",
      smallBusinessDescription:
        "छोटा व्यवसाय कैसे शुरू और चलाना है, यह सीखें.",

      digitalPayments: "डिजिटल भुगतान",
      digitalPaymentsDescription:
        "सुरक्षित डिजिटल भुगतान करना सीखें.",

      kitchenGardening: "किचन गार्डन",
      kitchenGardeningDescription:
        "घर पर सब्जियाँ उगाने के आसान तरीके सीखें.",

      businessIdeasTitle: "व्यवसाय के विचार",
      businessIdeasIntro:
        "ऐसे आसान व्यवसाय के विचार जानें जिन्हें आप शुरू कर सकती हैं.",

      tailoringBusiness: "सिलाई का काम",
      tailoringBusinessDescription:
        "सिलाई के बुनियादी कौशल का उपयोग करके घर से सिलाई का व्यवसाय शुरू करें.",

      tiffinService: "टिफिन सेवा",
      tiffinServiceDescription:
        "घर का बना खाना तैयार करके आसपास के ग्राहकों तक पहुँचाएँ.",

      pickleMaking: "अचार बनाना",
      pickleMakingDescription:
        "पारंपरिक तरीकों से घर का बना अचार तैयार करके बेचें.",

      dairyBusiness: "डेयरी व्यवसाय",
      dairyBusinessDescription:
        "दूध और डेयरी उत्पाद बेचकर छोटा डेयरी व्यवसाय शुरू करें.",

      handicrafts: "हस्तशिल्प",
      handicraftsDescription:
        "बैग, सजावट और अन्य हस्तनिर्मित वस्तुएँ बनाकर बेचें.",

      kitchenGarden: "किचन गार्डन",
      kitchenGardenDescription:
        "घर पर सब्जियाँ और जड़ी-बूटियाँ उगाएँ और अतिरिक्त उत्पाद बेचें.",

      governmentSchemesTitle: "सरकारी योजनाएँ",
      schemesIntro:
        "ऐसी योजनाएँ खोजें जो आपके और आपके परिवार के लिए मददगार हो सकती हैं.",

      pmKisan: "PM-KISAN",
      pmKisanDescription:
        "पात्र किसानों के लिए आर्थिक सहायता.",

      ayushmanBharat: "आयुष्मान भारत",
      ayushmanDescription:
        "पात्र परिवारों के लिए स्वास्थ्य कवरेज.",

      pmUjjwala: "PM उज्ज्वला योजना",
      ujjwalaDescription:
        "पात्र परिवारों के लिए LPG कनेक्शन सहायता.",

      pmAwas: "PM आवास योजना",
      awasDescription:
        "पात्र परिवारों के लिए आवास सहायता.",

      benefit: "लाभ",
      pmKisanBenefit: "प्रति वर्ष ₹6,000 तक",

      whoCanApply: "कौन आवेदन कर सकता है?",
      farmerRequirement: "आप किसान होने चाहिए.",
      schemeConditions:
        "आपको योजना की शर्तों को पूरा करना चाहिए.",
      validDetails:
        "आपके पास वैध पहचान और बैंक विवरण होने चाहिए.",

      documentsRequired: "आवश्यक दस्तावेज",
      aadhaar: "आधार कार्ड",
      bankAccount: "बैंक खाते का विवरण",
      landRecords: "भूमि के दस्तावेज",

      howToApply: "आवेदन कैसे करें?",
      applyStep1: "आधिकारिक PM-KISAN वेबसाइट पर जाएँ.",
      applyStep2: "आवश्यक जानकारी देकर पंजीकरण करें.",
      applyStep3: "आवेदन जमा करें.",
      applyStep4: "अपने आवेदन की स्थिति देखें.",

      listenHowToApply: "आवेदन करने का तरीका सुनें",

      womensRightsTitle: "महिलाओं के अधिकार",
      rightsIntro:
        "अपने अधिकारों को जानें और सुरक्षित रहना सीखें.",

      equalityRight: "समानता का अधिकार",
      equalityDescription:
        "हर महिला को समान व्यवहार और समान अवसर पाने का अधिकार है.",

      violenceProtection: "हिंसा से सुरक्षा",
      violenceDescription:
        "महिलाओं को सुरक्षित रहने और हिंसा के खिलाफ सहायता लेने का अधिकार है.",

      workplaceRights: "कार्यस्थल के अधिकार",
      workplaceDescription:
        "महिलाओं को सुरक्षित और सम्मानजनक कार्यस्थल का अधिकार है.",

      educationRight: "शिक्षा का अधिकार",
      educationDescription:
        "हर महिला और लड़की को शिक्षा प्राप्त करने का अधिकार है.",

      voiceAssistantTitle: "वॉइस असिस्टेंट",
      tapMicrophone: "माइक्रोफोन दबाएँ और बोलें",
      listening: "सुना जा रहा है...",
      speakNow: "अब बोलें",
      youSaid: "आपने कहा",
      listenToAnswer: "उत्तर सुनें",

      voiceWelcome:
        "नमस्ते! मैं आपका एम्पॉवरहर कनेक्ट सहायक हूँ। मैं आपकी कैसे मदद कर सकता हूँ?",

      voiceSchemes:
        "आप PM-KISAN, आयुष्मान भारत, PM उज्ज्वला योजना और PM आवास योजना जैसी सरकारी योजनाएँ देख सकती हैं.",

      voiceBusiness:
        "आप सिलाई, टिफिन सेवा, अचार बनाना, डेयरी व्यवसाय और हस्तशिल्प जैसे व्यवसाय के विचार देख सकती हैं.",

      voiceLearning:
        "आप खेती, सिलाई, कंप्यूटर कौशल, डिजिटल भुगतान और छोटे व्यवसाय के कौशल सीख सकती हैं.",

      voiceRights:
        "आप महिलाओं के अधिकार, हिंसा से सुरक्षा, कार्यस्थल के अधिकार और शिक्षा के अधिकार के बारे में जान सकती हैं."
    }
  },

  mr: {
    translation: {
      appName: "एम्पॉवरहर कनेक्ट",
      tagline: "शिका • वाढा • सक्षम व्हा",

      home: "मुख्यपृष्ठ",
      learning: "शिकणे",
      businessIdeas: "व्यवसायाच्या कल्पना",
      schemes: "सरकारी योजना",
      rights: "महिलांचे हक्क",
      voiceAssistant: "व्हॉइस असिस्टंट",

      chooseLanguage: "तुमची भाषा निवडा",
      continue: "पुढे जा",
      back: "मागे",
      view: "पहा",
      listen: "ऐका",
      stop: "थांबवा",
      watchVideo: "व्हिडिओ पहा",
      close: "बंद करा",
      next: "पुढे",
      previous: "मागील",
      submit: "सबमिट करा",

      welcome: "स्वागत आहे",
      explore: "अन्वेषण करा",
      quickHelp: "त्वरित मदत",

      learn: "शिका",
      learnDescription:
        "सोप्या व्हिडिओ आणि धड्यांद्वारे उपयुक्त कौशल्ये शिका.",

      businessDescription:
        "तुम्ही सुरू करू शकता अशा सोप्या व्यवसायाच्या कल्पना जाणून घ्या.",

      governmentSchemes: "सरकारी योजना",
      schemesDescription:
        "तुमच्यासाठी आणि तुमच्या कुटुंबासाठी उपयुक्त ठरू शकणाऱ्या सरकारी योजना शोधा.",

      womensRights: "महिलांचे हक्क",
      rightsDescription:
        "तुमचे हक्क जाणून घ्या आणि सुरक्षित कसे राहावे हे समजून घ्या.",

      askVoiceAssistant: "व्हॉइस असिस्टंटला विचारा",

      learningTitle: "शिकणे",
      learningIntro:
        "सोप्या व्हिडिओद्वारे उपयुक्त कौशल्ये शिका.",

      learnAtYourOwnPace: "तुमच्या सोयीनुसार शिका",
      learningDescription:
        "तुमच्या शिक्षणाला, कामाला किंवा छोटा व्यवसाय सुरू करण्यास मदत करणारी कौशल्ये शिका.",

      all: "सर्व",
      beginner: "नवशिक्या",
      advanced: "प्रगत",

      farming: "शेती",
      tailoring: "शिवणकाम",
      computer: "संगणक",
      business: "व्यवसाय",

      basicFarming: "शेतीची मूलभूत कौशल्ये",
      basicFarmingDescription:
        "सेंद्रिय शेतीच्या मूलभूत पद्धती शिका.",

      basicTailoring: "शिवणकामाची मूलभूत माहिती",
      basicTailoringDescription:
        "कापड कापणे आणि शिवण्याची मूलभूत कौशल्ये शिका.",

      computerBasics: "संगणकाची मूलभूत माहिती",
      computerBasicsDescription:
        "संगणकाची मूलभूत कौशल्ये टप्प्याटप्प्याने शिका.",

      smallBusiness: "लघु व्यवसाय",
      smallBusinessDescription:
        "लहान व्यवसाय कसा सुरू करावा आणि चालवावा हे शिका.",

      digitalPayments: "डिजिटल पेमेंट",
      digitalPaymentsDescription:
        "सुरक्षित डिजिटल पेमेंट कसे करावे हे शिका.",

      kitchenGardening: "घरगुती बागकाम",
      kitchenGardeningDescription:
        "घरी भाजीपाला वाढवण्याच्या सोप्या पद्धती शिका.",

      businessIdeasTitle: "व्यवसायाच्या कल्पना",
      businessIdeasIntro:
        "तुम्ही सुरू करू शकता अशा सोप्या व्यवसायाच्या कल्पना जाणून घ्या.",

      tailoringBusiness: "शिवणकामाचा व्यवसाय",
      tailoringBusinessDescription:
        "शिवणकामाच्या मूलभूत कौशल्यांचा वापर करून घरातून व्यवसाय सुरू करा.",

      tiffinService: "टिफिन सेवा",
      tiffinServiceDescription:
        "घरगुती अन्न तयार करून जवळच्या ग्राहकांना पोहोचवा.",

      pickleMaking: "लोणचे बनवणे",
      pickleMakingDescription:
        "पारंपरिक पद्धतीने घरगुती लोणचे तयार करून विक्री करा.",

      dairyBusiness: "दुग्ध व्यवसाय",
      dairyBusinessDescription:
        "दूध आणि दुग्धजन्य पदार्थ विकून छोटा दुग्ध व्यवसाय सुरू करा.",

      handicrafts: "हस्तकला",
      handicraftsDescription:
        "पिशव्या, सजावटीच्या वस्तू आणि इतर हस्तनिर्मित वस्तू तयार करून विक्री करा.",

      kitchenGarden: "घरगुती बाग",
      kitchenGardenDescription:
        "घरी भाजीपाला आणि औषधी वनस्पती वाढवा आणि अतिरिक्त उत्पादन विक्री करा.",

      governmentSchemesTitle: "सरकारी योजना",
      schemesIntro:
        "तुमच्यासाठी आणि तुमच्या कुटुंबासाठी उपयुक्त ठरू शकणाऱ्या योजना शोधा.",

      pmKisan: "PM-KISAN",
      pmKisanDescription:
        "पात्र शेतकऱ्यांसाठी आर्थिक मदत.",

      ayushmanBharat: "आयुष्मान भारत",
      ayushmanDescription:
        "पात्र कुटुंबांसाठी आरोग्य संरक्षण.",

      pmUjjwala: "PM उज्ज्वला योजना",
      ujjwalaDescription:
        "पात्र कुटुंबांसाठी LPG कनेक्शनची मदत.",

      pmAwas: "PM आवास योजना",
      awasDescription:
        "पात्र कुटुंबांसाठी घरासाठी मदत.",

      benefit: "लाभ",
      pmKisanBenefit: "दरवर्षी ₹6,000 पर्यंत",

      whoCanApply: "कोण अर्ज करू शकते?",
      farmerRequirement: "तुम्ही शेतकरी असणे आवश्यक आहे.",
      schemeConditions:
        "तुम्ही योजनेच्या अटी पूर्ण करणे आवश्यक आहे.",
      validDetails:
        "तुमच्याकडे वैध ओळखपत्र आणि बँक खात्याची माहिती असणे आवश्यक आहे.",

      documentsRequired: "आवश्यक कागदपत्रे",
      aadhaar: "आधार कार्ड",
      bankAccount: "बँक खात्याची माहिती",
      landRecords: "जमिनीची कागदपत्रे",

      howToApply: "अर्ज कसा करावा?",
      applyStep1: "अधिकृत PM-KISAN वेबसाइटला भेट द्या.",
      applyStep2: "आवश्यक माहिती देऊन नोंदणी करा.",
      applyStep3: "अर्ज सबमिट करा.",
      applyStep4: "तुमच्या अर्जाची स्थिती तपासा.",

      listenHowToApply: "अर्ज करण्याची पद्धत ऐका",

      womensRightsTitle: "महिलांचे हक्क",
      rightsIntro:
        "तुमचे हक्क जाणून घ्या आणि सुरक्षित राहायला शिका.",

      equalityRight: "समानतेचा अधिकार",
      equalityDescription:
        "प्रत्येक महिलेला समान वागणूक आणि समान संधी मिळण्याचा अधिकार आहे.",

      violenceProtection: "हिंसेपासून संरक्षण",
      violenceDescription:
        "महिलांना सुरक्षितपणे जगण्याचा आणि हिंसेविरुद्ध मदत घेण्याचा अधिकार आहे.",

      workplaceRights: "कामाच्या ठिकाणचे हक्क",
      workplaceDescription:
        "महिलांना सुरक्षित आणि सन्मानजनक कामाच्या ठिकाणाचा अधिकार आहे.",

      educationRight: "शिक्षणाचा अधिकार",
      educationDescription:
        "प्रत्येक महिला आणि मुलीला शिक्षण घेण्याचा अधिकार आहे.",

      voiceAssistantTitle: "व्हॉइस असिस्टंट",
      tapMicrophone: "मायक्रोफोन दाबा आणि बोला",
      listening: "ऐकत आहे...",
      speakNow: "आता बोला",
      youSaid: "तुम्ही म्हणालात",
      listenToAnswer: "उत्तर ऐका",

      voiceWelcome:
        "नमस्कार! मी तुमचा एम्पॉवरहर कनेक्ट सहाय्यक आहे. मी तुम्हाला कशी मदत करू शकतो?",

      voiceSchemes:
        "तुम्ही PM-KISAN, आयुष्मान भारत, PM उज्ज्वला योजना आणि PM आवास योजना यांसारख्या सरकारी योजना पाहू शकता.",

      voiceBusiness:
        "तुम्ही शिवणकाम, टिफिन सेवा, लोणचे बनवणे, दुग्ध व्यवसाय आणि हस्तकला यांसारख्या व्यवसायाच्या कल्पना पाहू शकता.",

      voiceLearning:
        "तुम्ही शेती, शिवणकाम, संगणक कौशल्ये, डिजिटल पेमेंट आणि लघु व्यवसायाची कौशल्ये शिकू शकता.",

      voiceRights:
        "तुम्ही महिलांचे हक्क, हिंसेपासून संरक्षण, कामाच्या ठिकाणचे हक्क आणि शिक्षणाच्या अधिकाराबद्दल जाणून घेऊ शकता."
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("selectedLanguage") || "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;