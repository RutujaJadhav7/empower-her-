const LANGUAGE_CONFIG = {
  en: {
    lang: "en-IN",
    languageCode: "en"
  },

  kn: {
    lang: "kn-IN",
    languageCode: "kn"
  },

  hi: {
    lang: "hi-IN",
    languageCode: "hi"
  },

  mr: {
    lang: "mr-IN",
    languageCode: "mr"
  }
};


/*
  Get the currently selected application language.
*/
export function getSelectedLanguage() {
  const savedLanguage =
    localStorage.getItem("selectedLanguage");

  if (LANGUAGE_CONFIG[savedLanguage]) {
    return savedLanguage;
  }

  return "en";
}


/*
  Check whether browser Speech Synthesis is available.
*/
export function isVoiceSupported() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window
  );
}


/*
  Get all voices currently available in the browser.
*/
export function getAvailableVoices() {
  if (!isVoiceSupported()) {
    return [];
  }

  return window.speechSynthesis.getVoices();
}


/*
  Wait until Chrome/Windows has loaded its voices.

  On some browsers getVoices() returns an empty array
  when the page loads for the first time.
*/
export function loadVoices(callback) {
  if (!isVoiceSupported()) {
    if (callback) {
      callback([]);
    }

    return;
  }

  const currentVoices =
    window.speechSynthesis.getVoices();

  if (currentVoices.length > 0) {
    if (callback) {
      callback(currentVoices);
    }

    return;
  }

  const handleVoicesChanged = () => {
    const voices =
      window.speechSynthesis.getVoices();

    if (callback) {
      callback(voices);
    }

    window.speechSynthesis.removeEventListener(
      "voiceschanged",
      handleVoicesChanged
    );
  };

  window.speechSynthesis.addEventListener(
    "voiceschanged",
    handleVoicesChanged
  );
}


/*
  Wait for voices and return them as a Promise.

  This solves the common Chrome issue where
  getVoices() initially returns [].
*/
function waitForVoices(timeout = 3000) {
  return new Promise((resolve) => {
    if (!isVoiceSupported()) {
      resolve([]);
      return;
    }

    const existingVoices =
      window.speechSynthesis.getVoices();

    if (existingVoices.length > 0) {
      resolve(existingVoices);
      return;
    }

    let finished = false;

    const finish = () => {
      if (finished) return;

      finished = true;

      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        handleVoicesChanged
      );

      resolve(
        window.speechSynthesis.getVoices()
      );
    };

    const handleVoicesChanged = () => {
      finish();
    };

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      handleVoicesChanged
    );

    setTimeout(() => {
      finish();
    }, timeout);
  });
}


/*
  Find the best voice for the requested language.

  IMPORTANT:
  We NEVER fall back from Marathi → Hindi,
  Kannada → Hindi, etc.

  Only the same language is accepted.
*/
export function getBestVoice(language) {
  if (!isVoiceSupported()) {
    return null;
  }

  const config =
    LANGUAGE_CONFIG[language];

  if (!config) {
    return null;
  }

  const voices =
    getAvailableVoices();

  if (!voices.length) {
    return null;
  }

  const targetLanguage =
    config.languageCode.toLowerCase();

  const targetLocale =
    config.lang.toLowerCase();


  /*
    Priority 1:
    Exact locale.

    Example:
    mr-IN
    hi-IN
    kn-IN
    en-IN
  */

  let voice = voices.find(
    (item) =>
      item.lang &&
      item.lang.toLowerCase() ===
        targetLocale
  );

  if (voice) {
    return voice;
  }


  /*
    Priority 2:
    Same language, any region.

    Example:
    mr
    mr-IN
    mr-MY

    But only Marathi voices for Marathi.
  */

  voice = voices.find(
    (item) => {
      if (!item.lang) return false;

      const voiceLanguage =
        item.lang
          .toLowerCase()
          .split("-")[0];

      return (
        voiceLanguage === targetLanguage
      );
    }
  );

  if (voice) {
    return voice;
  }


  /*
    No suitable voice found.
  */

  return null;
}


/*
  Return a readable description of available voices.
*/
export function getVoiceStatus(language) {
  if (!isVoiceSupported()) {
    return {
      supported: false,
      available: false,
      message:
        "Speech synthesis is not supported in this browser."
    };
  }

  const config =
    LANGUAGE_CONFIG[language];

  if (!config) {
    return {
      supported: true,
      available: false,
      message:
        "Selected language is not supported."
    };
  }

  const voices =
    getAvailableVoices();

  const languageVoices =
    voices.filter((voice) => {
      if (!voice.lang) return false;

      const voiceLanguage =
        voice.lang
          .toLowerCase()
          .split("-")[0];

      return (
        voiceLanguage ===
        config.languageCode
      );
    });

  if (languageVoices.length === 0) {
    return {
      supported: true,
      available: false,
      message:
        `No ${config.lang} voice is available in this browser.`,
      voices: []
    };
  }

  return {
    supported: true,
    available: true,
    message:
      `${languageVoices.length} ${config.lang} voice(s) available.`,
    voices: languageVoices
  };
}


/*
  Stop any currently speaking text.
*/
export function stopSpeaking() {
  if (!isVoiceSupported()) {
    return;
  }

  window.speechSynthesis.cancel();
}


/*
  Speak text in the selected language.
*/
export async function speakText(
  text,
  language,
  callbacks = {}
) {
  if (!isVoiceSupported()) {
    if (callbacks.onError) {
      callbacks.onError(
        "Speech synthesis is not supported in this browser."
      );
    }

    return;
  }

  if (!text || !text.trim()) {
    return;
  }


  /*
    Validate language.
  */

  const config =
    LANGUAGE_CONFIG[language] ||
    LANGUAGE_CONFIG.en;


  /*
    Stop previous speech.
  */

  window.speechSynthesis.cancel();


  /*
    Wait for Chrome to load voices.
  */

  const voices =
    await waitForVoices(3000);


  if (!voices.length) {
    if (callbacks.onError) {
      callbacks.onError(
        "No browser voices are available."
      );
    }

    return;
  }


  /*
    Find a voice for the SAME language.
  */

  const voice =
    getBestVoice(language);


  /*
    If the exact language is unavailable,
    do NOT silently speak using another language.
  */

  if (!voice) {
    const message =
      `No voice for ${config.lang} is available. ` +
      `Please install/enable the ${config.lang} language voice in Windows.`;

    console.warn(message);

    if (callbacks.onError) {
      callbacks.onError(message);
    }

    return;
  }


  /*
    Create speech.
  */

  const utterance =
    new SpeechSynthesisUtterance(
      text
    );


  /*
    Explicitly set language.
  */

  utterance.lang =
    config.lang;


  /*
    Explicitly set selected voice.
  */

  utterance.voice =
    voice;


  /*
    Natural speaking speed.
  */

  utterance.rate =
    0.85;

  utterance.pitch =
    1;

  utterance.volume =
    1;


  /*
    Callbacks.
  */

  utterance.onstart = () => {
    console.log(
      "Speech started"
    );

    console.log(
      "Language:",
      config.lang
    );

    console.log(
      "Voice:",
      voice.name
    );

    console.log(
      "Voice language:",
      voice.lang
    );

    if (callbacks.onStart) {
      callbacks.onStart();
    }
  };


  utterance.onend = () => {
    console.log(
      "Speech finished"
    );

    if (callbacks.onEnd) {
      callbacks.onEnd();
    }
  };


  utterance.onerror = (event) => {
    console.error(
      "Speech error:",
      event.error
    );

    if (callbacks.onError) {
      callbacks.onError(
        event.error
      );
    }
  };


  /*
    Chrome sometimes behaves better when
    speech starts after a very short delay
    following cancel().
  */

  setTimeout(() => {
    try {
      window.speechSynthesis.speak(
        utterance
      );
    } catch (error) {
      console.error(
        "Unable to start speech:",
        error
      );

      if (callbacks.onError) {
        callbacks.onError(
          error.message
        );
      }
    }
  }, 100);
}