// All learning topics, their videos, and the new "learn first" content.
// Content is written in English, Hindi, Kannada and Marathi.

export const learningItems = [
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

export function getVideoId(url) {
  if (!url) return "";

  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/
  );

  return match ? match[1] : "";
}

// ---------- Progress saved in the browser ----------

export function getLearnedTopics() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("learnedTopics") || "[]"
    );
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveLearnedTopic(topicId) {
  try {
    const current = getLearnedTopics();
    if (!current.includes(topicId)) {
      localStorage.setItem(
        "learnedTopics",
        JSON.stringify([...current, topicId])
      );
    }
  } catch {
    // ignore storage problems
  }
}

// ---------- Small labels used on the learning pages ----------

export const learningUi = {
  en: {
    startLearning: "Start Learning →",
    quickQuestion: "First, a quick question",
    yes: "Yes, I have",
    no: "Not yet",
    yesReply:
      "Wonderful! You already have a head start. Let's learn even more.",
    noReply:
      "That's perfectly fine! Everyone starts as a beginner. A few minutes today can change your tomorrow.",
    aboutTopic: "About this topic",
    keyPoints: "Remember these 3 things",
    tryToday: "Try this today",
    markLearned: "I have learned this",
    learned: "Learned ✓",
    congrats: "🎉 Great job! You finished this topic. Keep going!",
    learnedBadge: "✅ Learned",
    progress: "{n} of {total} topics learned",
    notFound: "This topic was not found."
  },
  hi: {
    startLearning: "सीखना शुरू करें →",
    quickQuestion: "पहले एक छोटा सवाल",
    yes: "हाँ, किया है",
    no: "अभी नहीं",
    yesReply:
      "बहुत बढ़िया! आपके पास पहले से थोड़ा अनुभव है। चलिए और सीखते हैं।",
    noReply:
      "कोई बात नहीं! हर कोई शुरुआत से ही सीखता है। आज के कुछ मिनट आपका कल बदल सकते हैं।",
    aboutTopic: "इस विषय के बारे में",
    keyPoints: "ये 3 बातें याद रखें",
    tryToday: "आज यह करके देखें",
    markLearned: "मैंने यह सीख लिया",
    learned: "सीख लिया ✓",
    congrats: "🎉 शाबाश! आपने यह विषय पूरा किया। आगे बढ़ते रहें!",
    learnedBadge: "✅ सीख लिया",
    progress: "{total} में से {n} विषय पूरे हुए",
    notFound: "यह विषय नहीं मिला।"
  },
  kn: {
    startLearning: "ಕಲಿಕೆ ಶುರುಮಾಡಿ →",
    quickQuestion: "ಮೊದಲು ಒಂದು ಚಿಕ್ಕ ಪ್ರಶ್ನೆ",
    yes: "ಹೌದು, ಮಾಡಿದ್ದೇನೆ",
    no: "ಇನ್ನೂ ಇಲ್ಲ",
    yesReply:
      "ತುಂಬಾ ಒಳ್ಳೆಯದು! ನಿಮಗೆ ಈಗಾಗಲೇ ಸ್ವಲ್ಪ ಅನುಭವ ಇದೆ. ಇನ್ನಷ್ಟು ಕಲಿಯೋಣ.",
    noReply:
      "ಪರವಾಗಿಲ್ಲ! ಎಲ್ಲರೂ ಆರಂಭದಿಂದಲೇ ಕಲಿಯುತ್ತಾರೆ. ಇಂದಿನ ಕೆಲವು ನಿಮಿಷಗಳು ನಿಮ್ಮ ನಾಳೆಯನ್ನು ಬದಲಿಸಬಹುದು.",
    aboutTopic: "ಈ ವಿಷಯದ ಬಗ್ಗೆ",
    keyPoints: "ಈ 3 ವಿಷಯ ನೆನಪಿಡಿ",
    tryToday: "ಇಂದೇ ಇದನ್ನು ಪ್ರಯತ್ನಿಸಿ",
    markLearned: "ನಾನು ಇದನ್ನು ಕಲಿತೆ",
    learned: "ಕಲಿತೆ ✓",
    congrats: "🎉 ಶಭಾಷ್! ನೀವು ಈ ವಿಷಯ ಮುಗಿಸಿದ್ದೀರಿ. ಮುಂದುವರಿಯಿರಿ!",
    learnedBadge: "✅ ಕಲಿತಿದ್ದೇನೆ",
    progress: "{total} ರಲ್ಲಿ {n} ವಿಷಯ ಪೂರ್ಣ",
    notFound: "ಈ ವಿಷಯ ಸಿಗಲಿಲ್ಲ."
  },
  mr: {
    startLearning: "शिकायला सुरुवात करा →",
    quickQuestion: "आधी एक छोटा प्रश्न",
    yes: "हो, केले आहे",
    no: "अजून नाही",
    yesReply:
      "छान! तुमच्याकडे आधीच थोडा अनुभव आहे. चला आणखी शिकूया.",
    noReply:
      "काही हरकत नाही! प्रत्येकजण सुरुवातीपासूनच शिकतो. आजची काही मिनिटे तुमचा उद्या बदलू शकतात.",
    aboutTopic: "या विषयाबद्दल",
    keyPoints: "या 3 गोष्टी लक्षात ठेवा",
    tryToday: "आज हे करून पहा",
    markLearned: "मी हे शिकले",
    learned: "शिकले ✓",
    congrats: "🎉 शाब्बास! तुम्ही हा विषय पूर्ण केला. असेच पुढे जा!",
    learnedBadge: "✅ शिकले",
    progress: "{total} पैकी {n} विषय पूर्ण",
    notFound: "हा विषय सापडला नाही."
  }
};

// ---------- Content for each topic (by topic id, then language) ----------

export const topicContent = {
  // 1. Basic Farming Skills
  1: {
    en: {
      question: "Have you ever grown vegetables or crops yourself?",
      paragraph:
        "Organic farming means growing crops without chemical fertilizers or pesticides. Instead, farmers use natural things like cow dung manure, compost and neem spray to keep the soil healthy and the plants safe. It costs less because you do not buy expensive chemicals, and the food is safer for your family. Changing the crop every season and using good seeds also help the land stay fertile for many years.",
      points: [
        "Make compost from kitchen waste and dry leaves",
        "Use neem leaf spray to keep insects away",
        "Change the crop every season to keep the soil strong"
      ],
      tryToday:
        "Start a small compost pit or pot with vegetable peels at home."
    },
    hi: {
      question: "क्या आपने कभी खुद सब्ज़ियाँ या फसलें उगाई हैं?",
      paragraph:
        "जैविक खेती का मतलब है रासायनिक खाद और कीटनाशकों के बिना फसल उगाना। इसमें गोबर की खाद, कंपोस्ट और नीम के छिड़काव जैसी प्राकृतिक चीज़ों से मिट्टी को स्वस्थ और पौधों को सुरक्षित रखा जाता है। इसमें महँगे रसायन नहीं खरीदने पड़ते, इसलिए खर्च कम आता है और परिवार को सुरक्षित भोजन मिलता है। फसल बदल-बदलकर बोने और अच्छे बीज चुनने से ज़मीन कई सालों तक उपजाऊ रहती है।",
      points: [
        "रसोई के कचरे और सूखे पत्तों से कंपोस्ट बनाएँ",
        "कीड़ों को दूर रखने के लिए नीम के पत्तों का छिड़काव करें",
        "मिट्टी मज़बूत रखने के लिए हर मौसम में फसल बदलें"
      ],
      tryToday:
        "घर पर सब्ज़ियों के छिलकों से एक छोटा कंपोस्ट गड्ढा या गमला शुरू करें।"
    },
    kn: {
      question:
        "ನೀವು ಎಂದಾದರೂ ತರಕಾರಿ ಅಥವಾ ಬೆಳೆಗಳನ್ನು ಸ್ವತಃ ಬೆಳೆಸಿದ್ದೀರಾ?",
      paragraph:
        "ಸಾವಯವ ಕೃಷಿ ಎಂದರೆ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ಮತ್ತು ಕೀಟನಾಶಕಗಳಿಲ್ಲದೆ ಬೆಳೆ ಬೆಳೆಸುವುದು. ಇದರಲ್ಲಿ ಸಗಣಿ ಗೊಬ್ಬರ, ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ಬೇವಿನ ಸಿಂಪಡಣೆಯಂತಹ ನೈಸರ್ಗಿಕ ವಸ್ತುಗಳಿಂದ ಮಣ್ಣನ್ನು ಆರೋಗ್ಯವಾಗಿ ಮತ್ತು ಗಿಡಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಲಾಗುತ್ತದೆ. ದುಬಾರಿ ರಾಸಾಯನಿಕಗಳನ್ನು ಕೊಳ್ಳಬೇಕಿಲ್ಲದ ಕಾರಣ ಖರ್ಚು ಕಡಿಮೆ, ಮತ್ತು ಕುಟುಂಬಕ್ಕೆ ಸುರಕ್ಷಿತ ಆಹಾರ ಸಿಗುತ್ತದೆ. ಬೆಳೆ ಬದಲಾಯಿಸಿ ಬಿತ್ತುವುದು ಮತ್ತು ಒಳ್ಳೆಯ ಬೀಜ ಬಳಸುವುದರಿಂದ ಭೂಮಿ ಹಲವು ವರ್ಷ ಫಲವತ್ತಾಗಿರುತ್ತದೆ.",
      points: [
        "ಅಡುಗೆಮನೆಯ ತ್ಯಾಜ್ಯ ಮತ್ತು ಒಣ ಎಲೆಗಳಿಂದ ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿ",
        "ಕೀಟಗಳನ್ನು ದೂರವಿಡಲು ಬೇವಿನ ಎಲೆಯ ಸಿಂಪಡಣೆ ಬಳಸಿ",
        "ಮಣ್ಣು ಗಟ್ಟಿಯಾಗಿರಲು ಪ್ರತಿ ಋತುವಿನಲ್ಲಿ ಬೆಳೆ ಬದಲಿಸಿ"
      ],
      tryToday:
        "ಮನೆಯಲ್ಲಿ ತರಕಾರಿ ಸಿಪ್ಪೆಗಳಿಂದ ಚಿಕ್ಕ ಕಾಂಪೋಸ್ಟ್ ಗುಂಡಿ ಅಥವಾ ಕುಂಡ ಶುರುಮಾಡಿ."
    },
    mr: {
      question:
        "तुम्ही कधी स्वतः भाजीपाला किंवा पिके पिकवली आहेत का?",
      paragraph:
        "सेंद्रिय शेती म्हणजे रासायनिक खते आणि कीटकनाशकांशिवाय पीक घेणे. यात शेणखत, कंपोस्ट आणि कडुनिंबाची फवारणी अशा नैसर्गिक गोष्टींनी माती निरोगी आणि झाडे सुरक्षित ठेवली जातात. महागडी रसायने विकत घ्यावी लागत नाहीत, त्यामुळे खर्च कमी येतो आणि कुटुंबाला सुरक्षित अन्न मिळते. पिकांची फेरपालट करणे आणि चांगले बियाणे वापरणे यामुळे जमीन अनेक वर्षे सुपीक राहते.",
      points: [
        "स्वयंपाकघरातील कचरा आणि सुकी पाने वापरून कंपोस्ट बनवा",
        "किडे दूर ठेवण्यासाठी कडुनिंबाच्या पानांची फवारणी करा",
        "माती कसदार राहण्यासाठी प्रत्येक हंगामात पीक बदला"
      ],
      tryToday:
        "घरी भाज्यांच्या सालींपासून छोटा कंपोस्ट खड्डा किंवा कुंडी सुरू करा."
    }
  },

  // 2. Basic Tailoring
  2: {
    en: {
      question: "Have you ever stitched or repaired a piece of clothing?",
      paragraph:
        "Tailoring is the skill of measuring, cutting and stitching cloth into clothes. A beginner first learns to take correct measurements, mark the cloth with chalk, cut it carefully and then stitch straight lines on a sewing machine. Once you practise blouses, kurtas and simple repairs, you can earn from home by stitching for neighbours and local shops. Good tailors are always needed in every village and town.",
      points: [
        "Learn to take body measurements correctly",
        "Practise straight stitching on waste cloth first",
        "Start with simple items like pillow covers and blouses"
      ],
      tryToday:
        "Take a piece of old cloth and practise hand stitching a straight line."
    },
    hi: {
      question: "क्या आपने कभी कपड़ा सिला है या ठीक किया है?",
      paragraph:
        "सिलाई कपड़े को नापने, काटने और सिलकर कपड़े बनाने का हुनर है। शुरुआत में सही नाप लेना, चॉक से कपड़े पर निशान लगाना, ध्यान से काटना और सिलाई मशीन पर सीधी सिलाई करना सीखा जाता है। ब्लाउज़, कुर्ता और छोटी मरम्मत का अभ्यास करने के बाद आप घर बैठे पड़ोसियों और दुकानों के लिए सिलाई करके कमा सकती हैं। हर गाँव और शहर में अच्छे दर्ज़ी की हमेशा ज़रूरत रहती है।",
      points: [
        "शरीर का सही नाप लेना सीखें",
        "पहले बेकार कपड़े पर सीधी सिलाई का अभ्यास करें",
        "तकिए के कवर और ब्लाउज़ जैसी आसान चीज़ों से शुरुआत करें"
      ],
      tryToday:
        "एक पुराना कपड़ा लें और हाथ से सीधी सिलाई करने का अभ्यास करें।"
    },
    kn: {
      question:
        "ನೀವು ಎಂದಾದರೂ ಬಟ್ಟೆ ಹೊಲಿದಿದ್ದೀರಾ ಅಥವಾ ರಿಪೇರಿ ಮಾಡಿದ್ದೀರಾ?",
      paragraph:
        "ಟೈಲರಿಂಗ್ ಎಂದರೆ ಬಟ್ಟೆಯನ್ನು ಅಳೆದು, ಕತ್ತರಿಸಿ, ಹೊಲಿದು ಉಡುಪು ತಯಾರಿಸುವ ಕೌಶಲ. ಆರಂಭದಲ್ಲಿ ಸರಿಯಾದ ಅಳತೆ ತೆಗೆದುಕೊಳ್ಳುವುದು, ಚಾಕ್‌ನಿಂದ ಗುರುತು ಹಾಕುವುದು, ಎಚ್ಚರಿಕೆಯಿಂದ ಕತ್ತರಿಸುವುದು ಮತ್ತು ಹೊಲಿಗೆ ಯಂತ್ರದಲ್ಲಿ ನೇರ ಹೊಲಿಗೆ ಹಾಕುವುದನ್ನು ಕಲಿಯುತ್ತೀರಿ. ಬ್ಲೌಸ್, ಕುರ್ತಾ ಮತ್ತು ಸಣ್ಣ ರಿಪೇರಿಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿದ ನಂತರ ಮನೆಯಲ್ಲೇ ಇದ್ದು ನೆರೆಹೊರೆಯವರಿಗೆ ಮತ್ತು ಅಂಗಡಿಗಳಿಗೆ ಹೊಲಿದು ಸಂಪಾದಿಸಬಹುದು. ಪ್ರತಿ ಹಳ್ಳಿ ಮತ್ತು ಪಟ್ಟಣದಲ್ಲಿ ಒಳ್ಳೆಯ ಟೈಲರ್‌ಗಳ ಅಗತ್ಯ ಯಾವಾಗಲೂ ಇರುತ್ತದೆ.",
      points: [
        "ದೇಹದ ಸರಿಯಾದ ಅಳತೆ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ಕಲಿಯಿರಿ",
        "ಮೊದಲು ಬೇಡದ ಬಟ್ಟೆಯ ಮೇಲೆ ನೇರ ಹೊಲಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ",
        "ದಿಂಬಿನ ಕವರ್, ಬ್ಲೌಸ್‌ನಂತಹ ಸರಳ ವಸ್ತುಗಳಿಂದ ಶುರುಮಾಡಿ"
      ],
      tryToday:
        "ಹಳೆಯ ಬಟ್ಟೆಯ ತುಂಡಿನ ಮೇಲೆ ಕೈಯಿಂದ ನೇರ ಹೊಲಿಗೆ ಹಾಕಿ ಅಭ್ಯಾಸ ಮಾಡಿ."
    },
    mr: {
      question: "तुम्ही कधी कपडे शिवले आहेत किंवा दुरुस्त केले आहेत का?",
      paragraph:
        "शिवणकाम म्हणजे कापड मोजणे, कापणे आणि शिवून कपडे तयार करण्याचे कौशल्य. सुरुवातीला अचूक माप घेणे, खडूने कापडावर खुणा करणे, काळजीपूर्वक कापणे आणि शिलाई मशीनवर सरळ शिलाई करणे शिकले जाते. ब्लाउज, कुर्ता आणि छोट्या दुरुस्तीचा सराव केल्यानंतर तुम्ही घरबसल्या शेजाऱ्यांसाठी आणि दुकानांसाठी शिवून कमाई करू शकता. प्रत्येक गावात आणि शहरात चांगल्या शिंप्याची नेहमीच गरज असते.",
      points: [
        "शरीराचे अचूक माप घेणे शिका",
        "आधी टाकाऊ कापडावर सरळ शिलाईचा सराव करा",
        "उशीचे अभ्रे आणि ब्लाउजसारख्या सोप्या वस्तूंपासून सुरुवात करा"
      ],
      tryToday:
        "जुन्या कापडाचा तुकडा घेऊन हाताने सरळ शिलाई घालण्याचा सराव करा."
    }
  },

  // 3. Computer Basics
  3: {
    en: {
      question:
        "Have you ever used a computer or a smartphone for work or study?",
      paragraph:
        "A computer helps you do many tasks quickly, like typing letters, saving photos, searching for information and sending messages. Start by learning the parts: the screen (monitor), keyboard, mouse and the CPU. Then learn how to switch it on safely, open programs, type in a document and save your file. With these few basics you can apply for jobs online, study on the internet and use government websites.",
      points: [
        "Know the main parts: monitor, keyboard, mouse, CPU",
        "Learn to type, save and open a file",
        "Use the internet safely and never share your password"
      ],
      tryToday:
        "Open Notepad or a Word file, type five lines about yourself and save it."
    },
    hi: {
      question:
        "क्या आपने कभी काम या पढ़ाई के लिए कंप्यूटर या स्मार्टफ़ोन इस्तेमाल किया है?",
      paragraph:
        "कंप्यूटर से चिट्ठी टाइप करना, फ़ोटो सहेजना, जानकारी खोजना और संदेश भेजना जैसे कई काम जल्दी हो जाते हैं। सबसे पहले इसके हिस्से जानें: स्क्रीन (मॉनिटर), कीबोर्ड, माउस और सीपीयू। फिर इसे सही तरीके से चालू करना, प्रोग्राम खोलना, दस्तावेज़ में टाइप करना और फ़ाइल सेव करना सीखें। इन बुनियादी बातों से आप ऑनलाइन नौकरी के लिए आवेदन कर सकती हैं, इंटरनेट से पढ़ाई कर सकती हैं और सरकारी वेबसाइट इस्तेमाल कर सकती हैं।",
      points: [
        "मुख्य हिस्से जानें: मॉनिटर, कीबोर्ड, माउस, सीपीयू",
        "टाइप करना, फ़ाइल सेव करना और खोलना सीखें",
        "इंटरनेट सुरक्षित रूप से चलाएँ और अपना पासवर्ड किसी को न बताएँ"
      ],
      tryToday:
        "नोटपैड या वर्ड फ़ाइल खोलकर अपने बारे में पाँच पंक्तियाँ टाइप करें और सेव करें।"
    },
    kn: {
      question:
        "ನೀವು ಎಂದಾದರೂ ಕೆಲಸ ಅಥವಾ ಓದಿಗಾಗಿ ಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಸಿದ್ದೀರಾ?",
      paragraph:
        "ಕಂಪ್ಯೂಟರ್‌ನಿಂದ ಪತ್ರ ಟೈಪ್ ಮಾಡುವುದು, ಫೋಟೋ ಉಳಿಸುವುದು, ಮಾಹಿತಿ ಹುಡುಕುವುದು ಮತ್ತು ಸಂದೇಶ ಕಳುಹಿಸುವುದು ಮುಂತಾದ ಹಲವು ಕೆಲಸಗಳು ಬೇಗ ಆಗುತ್ತವೆ. ಮೊದಲು ಅದರ ಭಾಗಗಳನ್ನು ತಿಳಿಯಿರಿ: ಪರದೆ (ಮಾನಿಟರ್), ಕೀಬೋರ್ಡ್, ಮೌಸ್ ಮತ್ತು ಸಿಪಿಯು. ನಂತರ ಅದನ್ನು ಸರಿಯಾಗಿ ಆನ್ ಮಾಡುವುದು, ಪ್ರೋಗ್ರಾಂ ತೆರೆಯುವುದು, ಡಾಕ್ಯುಮೆಂಟ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡುವುದು ಮತ್ತು ಫೈಲ್ ಸೇವ್ ಮಾಡುವುದನ್ನು ಕಲಿಯಿರಿ. ಈ ಮೂಲ ವಿಷಯಗಳಿಂದ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಉದ್ಯೋಗಕ್ಕೆ ಅರ್ಜಿ ಹಾಕಬಹುದು, ಇಂಟರ್ನೆಟ್‌ನಲ್ಲಿ ಓದಬಹುದು ಮತ್ತು ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಬಳಸಬಹುದು.",
      points: [
        "ಮುಖ್ಯ ಭಾಗಗಳನ್ನು ತಿಳಿಯಿರಿ: ಮಾನಿಟರ್, ಕೀಬೋರ್ಡ್, ಮೌಸ್, ಸಿಪಿಯು",
        "ಟೈಪ್ ಮಾಡುವುದು, ಫೈಲ್ ಸೇವ್ ಮಾಡುವುದು ಮತ್ತು ತೆರೆಯುವುದನ್ನು ಕಲಿಯಿರಿ",
        "ಇಂಟರ್ನೆಟ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸಿ, ಪಾಸ್‌ವರ್ಡ್ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ"
      ],
      tryToday:
        "ನೋಟ್‌ಪ್ಯಾಡ್ ಅಥವಾ ವರ್ಡ್ ಫೈಲ್ ತೆರೆದು ನಿಮ್ಮ ಬಗ್ಗೆ ಐದು ಸಾಲು ಟೈಪ್ ಮಾಡಿ ಸೇವ್ ಮಾಡಿ."
    },
    mr: {
      question:
        "तुम्ही कधी कामासाठी किंवा अभ्यासासाठी संगणक किंवा स्मार्टफोन वापरला आहे का?",
      paragraph:
        "संगणकामुळे पत्र टाइप करणे, फोटो साठवणे, माहिती शोधणे आणि संदेश पाठवणे अशी अनेक कामे लवकर होतात. आधी त्याचे भाग जाणून घ्या: स्क्रीन (मॉनिटर), कीबोर्ड, माउस आणि सीपीयू. मग तो नीट सुरू करणे, प्रोग्राम उघडणे, दस्तऐवजात टाइप करणे आणि फाइल सेव्ह करणे शिका. या मूलभूत गोष्टींमुळे तुम्ही ऑनलाइन नोकरीसाठी अर्ज करू शकता, इंटरनेटवर अभ्यास करू शकता आणि सरकारी वेबसाइट वापरू शकता.",
      points: [
        "मुख्य भाग जाणून घ्या: मॉनिटर, कीबोर्ड, माउस, सीपीयू",
        "टाइप करणे, फाइल सेव्ह करणे आणि उघडणे शिका",
        "इंटरनेट सुरक्षितपणे वापरा आणि पासवर्ड कोणालाही सांगू नका"
      ],
      tryToday:
        "नोटपॅड किंवा वर्ड फाइल उघडून स्वतःबद्दल पाच ओळी टाइप करा आणि सेव्ह करा."
    }
  },

  // 4. Small Business
  4: {
    en: {
      question:
        "Have you ever thought about earning money from a small business of your own?",
      paragraph:
        "A small business starts with a simple idea that people near you need, such as snacks, tailoring, groceries or tutoring. First decide what to sell, find out what customers want, and calculate your cost and profit. Start small with your own savings or a self-help group loan, and keep a notebook to write your daily income and expenses. When your customers are happy, they will bring more customers, and your business will grow step by step.",
      points: [
        "Choose something people near you already need",
        "Write down your cost, selling price and profit",
        "Keep a daily notebook of income and expenses"
      ],
      tryToday:
        "Write down three things people in your area often ask for or buy."
    },
    hi: {
      question:
        "क्या आपने कभी अपना छोटा व्यवसाय शुरू करके कमाने के बारे में सोचा है?",
      paragraph:
        "छोटा व्यवसाय एक सरल विचार से शुरू होता है, जिसकी आपके आस-पास के लोगों को ज़रूरत हो, जैसे नाश्ता, सिलाई, किराना या ट्यूशन। पहले तय करें कि क्या बेचना है, ग्राहकों को क्या चाहिए यह पता करें और अपनी लागत व मुनाफ़ा जोड़ें। अपनी बचत या स्वयं सहायता समूह के कर्ज़ से छोटी शुरुआत करें और रोज़ की कमाई-खर्च एक कॉपी में लिखें। जब ग्राहक खुश होते हैं तो वे और ग्राहक लाते हैं, और आपका व्यवसाय धीरे-धीरे बढ़ता है।",
      points: [
        "ऐसी चीज़ चुनें जिसकी आपके आस-पास पहले से माँग हो",
        "अपनी लागत, बिक्री मूल्य और मुनाफ़ा लिखें",
        "रोज़ की कमाई और खर्च की कॉपी रखें"
      ],
      tryToday:
        "अपने इलाके में लोग जो तीन चीज़ें अक्सर माँगते या खरीदते हैं, उन्हें लिखें।"
    },
    kn: {
      question:
        "ನೀವು ಎಂದಾದರೂ ಸ್ವಂತ ಸಣ್ಣ ವ್ಯಾಪಾರ ಮಾಡಿ ಸಂಪಾದಿಸುವ ಬಗ್ಗೆ ಯೋಚಿಸಿದ್ದೀರಾ?",
      paragraph:
        "ಸಣ್ಣ ವ್ಯಾಪಾರ ಒಂದು ಸರಳ ಕಲ್ಪನೆಯಿಂದ ಶುರುವಾಗುತ್ತದೆ, ಅದು ನಿಮ್ಮ ಸುತ್ತಲಿನ ಜನರಿಗೆ ಬೇಕಾದದ್ದಾಗಿರಬೇಕು, ಉದಾಹರಣೆಗೆ ತಿಂಡಿ, ಹೊಲಿಗೆ, ದಿನಸಿ ಅಥವಾ ಟ್ಯೂಷನ್. ಮೊದಲು ಏನು ಮಾರಬೇಕೆಂದು ನಿರ್ಧರಿಸಿ, ಗ್ರಾಹಕರಿಗೆ ಏನು ಬೇಕೆಂದು ತಿಳಿಯಿರಿ ಮತ್ತು ನಿಮ್ಮ ಖರ್ಚು ಹಾಗೂ ಲಾಭವನ್ನು ಲೆಕ್ಕ ಹಾಕಿ. ನಿಮ್ಮ ಉಳಿತಾಯ ಅಥವಾ ಸ್ವಸಹಾಯ ಗುಂಪಿನ ಸಾಲದಿಂದ ಚಿಕ್ಕದಾಗಿ ಶುರುಮಾಡಿ ಮತ್ತು ದಿನದ ಆದಾಯ-ಖರ್ಚನ್ನು ಒಂದು ಪುಸ್ತಕದಲ್ಲಿ ಬರೆಯಿರಿ. ಗ್ರಾಹಕರು ಖುಷಿಯಾದರೆ ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಕರೆತರುತ್ತಾರೆ, ಹೀಗೆ ವ್ಯಾಪಾರ ಹಂತಹಂತವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.",
      points: [
        "ನಿಮ್ಮ ಸುತ್ತಲಿನ ಜನರಿಗೆ ಈಗಾಗಲೇ ಬೇಕಾದದ್ದನ್ನು ಆರಿಸಿ",
        "ನಿಮ್ಮ ಖರ್ಚು, ಮಾರಾಟ ಬೆಲೆ ಮತ್ತು ಲಾಭ ಬರೆಯಿರಿ",
        "ದಿನದ ಆದಾಯ ಮತ್ತು ಖರ್ಚಿನ ಪುಸ್ತಕ ಇಡಿ"
      ],
      tryToday:
        "ನಿಮ್ಮ ಪ್ರದೇಶದ ಜನರು ಆಗಾಗ್ಗೆ ಕೇಳುವ ಅಥವಾ ಕೊಳ್ಳುವ ಮೂರು ವಸ್ತುಗಳನ್ನು ಬರೆಯಿರಿ."
    },
    mr: {
      question:
        "तुम्ही कधी स्वतःचा छोटा व्यवसाय करून कमाई करण्याचा विचार केला आहे का?",
      paragraph:
        "छोटा व्यवसाय एका साध्या कल्पनेतून सुरू होतो, जी तुमच्या आजूबाजूच्या लोकांना हवी असेल, जसे की खाऊ, शिवणकाम, किराणा किंवा शिकवणी. आधी काय विकायचे ते ठरवा, ग्राहकांना काय हवे आहे ते जाणून घ्या आणि तुमचा खर्च व नफा मोजा. स्वतःची बचत किंवा बचत गटाच्या कर्जातून छोट्या प्रमाणात सुरुवात करा आणि रोजचे उत्पन्न व खर्च एका वहीत लिहा. ग्राहक खूश झाले की ते नवीन ग्राहक आणतात आणि तुमचा व्यवसाय टप्प्याटप्प्याने वाढतो.",
      points: [
        "तुमच्या आजूबाजूच्या लोकांना आधीच हवी असलेली गोष्ट निवडा",
        "तुमचा खर्च, विक्री किंमत आणि नफा लिहून ठेवा",
        "रोजच्या उत्पन्नाची आणि खर्चाची वही ठेवा"
      ],
      tryToday:
        "तुमच्या परिसरातील लोक वारंवार मागतात किंवा विकत घेतात अशा तीन गोष्टी लिहा."
    }
  },

  // 5. Digital Payments
  5: {
    en: {
      question:
        "Have you ever paid or received money using a phone, like UPI or PhonePe?",
      paragraph:
        "Digital payment means sending and receiving money using your phone instead of cash. With a bank account linked to a UPI app, you can pay shops, send money to family and receive payments for your work in a few seconds. It is safe when you follow simple rules: never share your UPI PIN or OTP with anyone, and always check the name before you pay. It also keeps a record of every payment, which helps you manage your money.",
      points: [
        "Link your bank account to a UPI app",
        "Never share your UPI PIN or OTP with anyone",
        "Check the receiver's name before you pay"
      ],
      tryToday:
        "Ask a trusted family member to help you send a ₹1 test payment."
    },
    hi: {
      question:
        "क्या आपने कभी फ़ोन से पैसे भेजे या लिए हैं, जैसे यूपीआई या फ़ोनपे से?",
      paragraph:
        "डिजिटल भुगतान का मतलब है नकद की जगह फ़ोन से पैसे भेजना और पाना। बैंक खाते को यूपीआई ऐप से जोड़ने के बाद आप कुछ ही सेकंड में दुकान में भुगतान कर सकती हैं, परिवार को पैसे भेज सकती हैं और अपने काम के पैसे पा सकती हैं। सरल नियम मानने पर यह सुरक्षित है: अपना यूपीआई पिन या ओटीपी किसी को न बताएँ और भुगतान से पहले नाम ज़रूर जाँचें। इसमें हर भुगतान का रिकॉर्ड भी रहता है, जिससे पैसों का हिसाब रखना आसान होता है।",
      points: [
        "अपना बैंक खाता यूपीआई ऐप से जोड़ें",
        "यूपीआई पिन या ओटीपी किसी को न बताएँ",
        "भुगतान से पहले पाने वाले का नाम जाँचें"
      ],
      tryToday:
        "किसी भरोसेमंद परिवार के सदस्य की मदद से ₹1 का टेस्ट भुगतान भेजें।"
    },
    kn: {
      question:
        "ನೀವು ಎಂದಾದರೂ ಫೋನ್ ಮೂಲಕ, ಯುಪಿಐ ಅಥವಾ ಫೋನ್‌ಪೇ ಬಳಸಿ, ಹಣ ಕಳುಹಿಸಿದ್ದೀರಾ ಅಥವಾ ಪಡೆದಿದ್ದೀರಾ?",
      paragraph:
        "ಡಿಜಿಟಲ್ ಪಾವತಿ ಎಂದರೆ ನಗದಿನ ಬದಲು ಫೋನ್ ಮೂಲಕ ಹಣ ಕಳುಹಿಸುವುದು ಮತ್ತು ಪಡೆಯುವುದು. ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಯುಪಿಐ ಆ್ಯಪ್‌ಗೆ ಜೋಡಿಸಿದರೆ ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಅಂಗಡಿಗೆ ಪಾವತಿಸಬಹುದು, ಕುಟುಂಬಕ್ಕೆ ಹಣ ಕಳುಹಿಸಬಹುದು ಮತ್ತು ನಿಮ್ಮ ಕೆಲಸದ ಹಣ ಪಡೆಯಬಹುದು. ಸರಳ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸಿದರೆ ಇದು ಸುರಕ್ಷಿತ: ನಿಮ್ಮ ಯುಪಿಐ ಪಿನ್ ಅಥವಾ ಒಟಿಪಿಯನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ ಮತ್ತು ಪಾವತಿಸುವ ಮೊದಲು ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ. ಪ್ರತಿ ಪಾವತಿಯ ದಾಖಲೆಯೂ ಉಳಿಯುವುದರಿಂದ ಹಣದ ಲೆಕ್ಕ ಇಡುವುದು ಸುಲಭ.",
      points: [
        "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಯುಪಿಐ ಆ್ಯಪ್‌ಗೆ ಜೋಡಿಸಿ",
        "ಯುಪಿಐ ಪಿನ್ ಅಥವಾ ಒಟಿಪಿಯನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ",
        "ಪಾವತಿಸುವ ಮೊದಲು ಪಡೆಯುವವರ ಹೆಸರು ಪರಿಶೀಲಿಸಿ"
      ],
      tryToday:
        "ನಂಬಿಕಸ್ಥ ಕುಟುಂಬ ಸದಸ್ಯರ ಸಹಾಯದಿಂದ ₹1 ಪರೀಕ್ಷಾ ಪಾವತಿ ಕಳುಹಿಸಿ."
    },
    mr: {
      question:
        "तुम्ही कधी फोनवरून, म्हणजे यूपीआय किंवा फोनपेने, पैसे पाठवले किंवा घेतले आहेत का?",
      paragraph:
        "डिजिटल पेमेंट म्हणजे रोखीऐवजी फोनवरून पैसे पाठवणे आणि घेणे. बँक खाते यूपीआय अॅपशी जोडल्यावर तुम्ही काही सेकंदांत दुकानात पैसे देऊ शकता, कुटुंबाला पैसे पाठवू शकता आणि तुमच्या कामाचे पैसे मिळवू शकता. साधे नियम पाळल्यास हे सुरक्षित आहे: तुमचा यूपीआय पिन किंवा ओटीपी कोणालाही सांगू नका आणि पैसे देण्यापूर्वी नाव तपासा. प्रत्येक व्यवहाराची नोंद राहते, त्यामुळे पैशांचा हिशोब ठेवणे सोपे होते.",
      points: [
        "तुमचे बँक खाते यूपीआय अॅपशी जोडा",
        "यूपीआय पिन किंवा ओटीपी कोणालाही सांगू नका",
        "पैसे देण्यापूर्वी घेणाऱ्याचे नाव तपासा"
      ],
      tryToday:
        "विश्वासू कुटुंबातील व्यक्तीच्या मदतीने ₹1 चे चाचणी पेमेंट पाठवा."
    }
  },

  // 6. Kitchen Gardening
  6: {
    en: {
      question:
        "Do you have a small space at home, like a window or a yard, for plants?",
      paragraph:
        "A kitchen garden is a small garden where you grow vegetables and herbs for your own family, in a yard, on a terrace or even in old buckets. Easy plants to start with are tomatoes, chillies, spinach, coriander and curry leaves. They need a few hours of sunlight, water every day, and soil mixed with compost. You get fresh, chemical-free food and save money every month.",
      points: [
        "Choose a spot with at least 4-5 hours of sunlight",
        "Mix soil with compost and use old buckets or pots",
        "Start with easy plants: coriander, spinach, chilli"
      ],
      tryToday:
        "Sow a few coriander or fenugreek seeds in a small pot today."
    },
    hi: {
      question:
        "क्या आपके घर में पौधों के लिए थोड़ी जगह है, जैसे खिड़की या आँगन?",
      paragraph:
        "किचन गार्डन एक छोटा बगीचा है जिसमें आप अपने परिवार के लिए सब्ज़ियाँ और जड़ी-बूटियाँ उगाते हैं, आँगन में, छत पर या पुरानी बाल्टियों में भी। टमाटर, मिर्च, पालक, धनिया और करी पत्ता शुरू करने के लिए आसान पौधे हैं। उन्हें कुछ घंटे धूप, रोज़ पानी और कंपोस्ट मिली मिट्टी चाहिए। इससे आपको ताज़ा, रसायन-मुक्त भोजन मिलता है और हर महीने पैसे भी बचते हैं।",
      points: [
        "ऐसी जगह चुनें जहाँ 4-5 घंटे धूप आती हो",
        "मिट्टी में कंपोस्ट मिलाएँ और पुरानी बाल्टी या गमले इस्तेमाल करें",
        "आसान पौधों से शुरुआत करें: धनिया, पालक, मिर्च"
      ],
      tryToday:
        "आज एक छोटे गमले में थोड़े धनिया या मेथी के बीज बो दें।"
    },
    kn: {
      question:
        "ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಗಿಡಗಳಿಗೆ ಸ್ವಲ್ಪ ಜಾಗ ಇದೆಯೇ, ಉದಾಹರಣೆಗೆ ಕಿಟಕಿ ಅಥವಾ ಅಂಗಳ?",
      paragraph:
        "ಕಿಚನ್ ಗಾರ್ಡನ್ ಎಂದರೆ ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕಾಗಿ ತರಕಾರಿ ಮತ್ತು ಸೊಪ್ಪುಗಳನ್ನು ಬೆಳೆಸುವ ಚಿಕ್ಕ ತೋಟ, ಅಂಗಳದಲ್ಲಿ, ತಾರಸಿಯಲ್ಲಿ ಅಥವಾ ಹಳೆಯ ಬಕೆಟ್‌ಗಳಲ್ಲಿಯೂ ಮಾಡಬಹುದು. ಟೊಮೆಟೊ, ಮೆಣಸಿನಕಾಯಿ, ಪಾಲಕ್, ಕೊತ್ತಂಬರಿ ಮತ್ತು ಕರಿಬೇವು ಶುರುಮಾಡಲು ಸುಲಭದ ಗಿಡಗಳು. ಅವಕ್ಕೆ ಕೆಲವು ಗಂಟೆ ಬಿಸಿಲು, ದಿನವೂ ನೀರು ಮತ್ತು ಕಾಂಪೋಸ್ಟ್ ಬೆರೆಸಿದ ಮಣ್ಣು ಬೇಕು. ಇದರಿಂದ ತಾಜಾ, ರಾಸಾಯನಿಕ ಮುಕ್ತ ಆಹಾರ ಸಿಗುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ಹಣ ಉಳಿಯುತ್ತದೆ.",
      points: [
        "ಕನಿಷ್ಠ 4-5 ಗಂಟೆ ಬಿಸಿಲು ಬೀಳುವ ಜಾಗ ಆರಿಸಿ",
        "ಮಣ್ಣಿಗೆ ಕಾಂಪೋಸ್ಟ್ ಬೆರೆಸಿ, ಹಳೆಯ ಬಕೆಟ್ ಅಥವಾ ಕುಂಡ ಬಳಸಿ",
        "ಸುಲಭ ಗಿಡಗಳಿಂದ ಶುರುಮಾಡಿ: ಕೊತ್ತಂಬರಿ, ಪಾಲಕ್, ಮೆಣಸಿನಕಾಯಿ"
      ],
      tryToday:
        "ಇವತ್ತೇ ಒಂದು ಚಿಕ್ಕ ಕುಂಡದಲ್ಲಿ ಸ್ವಲ್ಪ ಕೊತ್ತಂಬರಿ ಅಥವಾ ಮೆಂತ್ಯ ಬೀಜ ಬಿತ್ತಿ."
    },
    mr: {
      question:
        "तुमच्या घरी रोपांसाठी थोडी जागा आहे का, जसे की खिडकी किंवा अंगण?",
      paragraph:
        "किचन गार्डन म्हणजे तुमच्या कुटुंबासाठी भाज्या आणि औषधी वनस्पती पिकवण्याची छोटी बाग, अंगणात, गच्चीवर किंवा जुन्या बादल्यांतही करता येते. टोमॅटो, मिरची, पालक, कोथिंबीर आणि कढीपत्ता सुरू करायला सोपी रोपे आहेत. त्यांना काही तास ऊन, रोज पाणी आणि कंपोस्ट मिसळलेली माती लागते. यामुळे ताजे, रसायनमुक्त अन्न मिळते आणि दरमहा पैसे वाचतात.",
      points: [
        "४-५ तास ऊन येणारी जागा निवडा",
        "मातीत कंपोस्ट मिसळा आणि जुन्या बादल्या किंवा कुंड्या वापरा",
        "सोप्या रोपांपासून सुरुवात करा: कोथिंबीर, पालक, मिरची"
      ],
      tryToday:
        "आजच एका छोट्या कुंडीत थोडे कोथिंबीर किंवा मेथीचे बी पेरा."
    }
  }
};
