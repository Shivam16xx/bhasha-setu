import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appName: "Bhasha Setu",
      tagline: "Language Bridge for Primary Classrooms",
      nav: {
        home: "Home",
        liveTranslate: "Live Translation",
        library: "Lesson Library",
        savedLessons: "My Lesson Set",
        history: "Session History",
        admin: "Coordinator Dashboard",
        pricing: "For Schools",
        settings: "Settings",
        login: "Teacher Login",
        getStarted: "Get Started Free",
        logout: "Sign Out",
        demoTrial: "Try 60s Demo"
      },
      dashboard: {
        welcome: "Namaskara / Welcome",
        startLive: "Start Live Translation",
        startLiveDesc: "Speak or type in your language, hear and display in your student's home tongue.",
        openLibrary: "Browse Content Library",
        openLibraryDesc: "Ready-to-use Class 1-5 pedagogical cards for numbers, greetings, and classroom instructions.",
        savedCount: "Cards in Lesson Set",
        activePair: "Active Language Bridge",
        recommendedToday: "Essential Classroom Phrases for Today"
      },
      translate: {
        sourceLabel: "Teacher Speaks / Types",
        targetLabel: "Student Hears & Sees",
        typePlaceholder: "Type classroom instruction here (e.g. Please sit down)...",
        tapToSpeak: "Tap to Speak",
        listening: "Listening carefully...",
        speakingOutput: "Playing translated speech aloud...",
        simplifiedBadge: "Class 1-5 Pedagogical Simplification",
        recentExchanges: "Session Transcript",
        clearAll: "Clear",
        endSession: "End Session",
        swap: "Swap Direction",
        replayAudio: "Listen Again"
      },
      offline: {
        offlineNotice: "Offline Mode Active",
        offlineDesc: "Cached classroom lessons and recent translations are available without internet."
      }
    }
  },
  hi: {
    translation: {
      appName: "भाषा सेतु",
      tagline: "प्राथमिक कक्षाओं के लिए भाषा सेतु",
      nav: {
        home: "मुख्य पृष्ठ",
        liveTranslate: "लाइव अनुवाद",
        library: "पाठ्य पुस्तकालय",
        savedLessons: "मेरा पाठ सेट",
        history: "सत्र इतिहास",
        admin: "प्रशासक डैशबोर्ड",
        pricing: "विद्यालयों के लिए",
        settings: "सेटिंग्स",
        login: "शिक्षक लॉगिन",
        getStarted: "निःशुल्क शुरू करें",
        logout: "लॉगआउट",
        demoTrial: "डेमो आज़माएं"
      },
      dashboard: {
        welcome: "नमस्ते / स्वागत है",
        startLive: "लाइव अनुवाद शुरू करें",
        startLiveDesc: "अपनी भाषा में बोलें या लिखें, छात्र की मातृभाषा में सुनें और दिखाएं।",
        openLibrary: "सामग्री पुस्तकालय देखें",
        openLibraryDesc: "कक्षा 1-5 के लिए गिनती, अभिवादन और निर्देशों के उपयोगी कार्ड।",
        savedCount: "सहेजे गए पाठ कार्ड",
        activePair: "सक्रिय भाषा जोड़ी",
        recommendedToday: "आज की कक्षा के लिए आवश्यक निर्देश"
      },
      translate: {
        sourceLabel: "शिक्षक बोलें या लिखें",
        targetLabel: "विद्यार्थी सुनें और देखें",
        typePlaceholder: "कक्षा निर्देश यहाँ लिखें (जैसे: कृपया बैठ जाइए)...",
        tapToSpeak: "बोलने के लिए दबाएं",
        listening: "ध्यान से सुन रहे हैं...",
        speakingOutput: "अनुवाद सुनाया जा रहा है...",
        simplifiedBadge: "कक्षा 1-5 बाल-सुलभ अनुवाद",
        recentExchanges: "कक्षा संवाद प्रतिलिपि",
        clearAll: "साफ़ करें",
        endSession: "सत्र समाप्त करें",
        swap: "दिशा बदलें",
        replayAudio: "फिर से सुनें"
      },
      offline: {
        offlineNotice: "ऑफ़लाइन मोड सक्रिय",
        offlineDesc: "इंटरनेट के बिना भी सहेजे गए पाठ और अनुवाद उपलब्ध हैं।"
      }
    }
  },
  kn: {
    translation: {
      appName: "ಭಾಷಾ ಸೇತು",
      tagline: "ಪ್ರಾಥಮಿಕ ತರಗತಿಗಳಿಗೆ ಭಾಷಾ ಸೇತು",
      nav: {
        home: "ಮುಖಪುಟ",
        liveTranslate: "ನೇರ ಅನುವಾದ",
        library: "ಪಾಠ ಸಂಗ್ರಹ",
        savedLessons: "ನನ್ನ ಪಾಠದ ಸೆಟ್",
        history: "ಹಿಂದಿನ ಅಧಿವೇಶನಗಳು",
        admin: "ಸಂಯೋಜಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        pricing: "ಶಾಲೆಗಳಿಗಾಗಿ",
        settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
        login: "ಶಿಕ್ಷಕರ ಲಾಗಿನ್",
        getStarted: "ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ",
        logout: "ನಿರ್ಗಮಿಸಿ",
        demoTrial: "ಡೆಮೋ ವೀಕ್ಷಿಸಿ"
      },
      dashboard: {
        welcome: "ನಮಸ್ಕಾರ / ಸುಸ್ವಾಗತ",
        startLive: "ನೇರ ಅನುವಾದ ಪ್ರಾರಂಭಿಸಿ",
        startLiveDesc: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಬರೆಯಿರಿ, ಮಗುವಿನ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಕೇಳಿಸಿ.",
        openLibrary: "ಪಾಠ ಸಂಗ್ರಹವನ್ನು ನೋಡಿ",
        openLibraryDesc: "1-5 ನೇ ತರಗತಿಯ ಮಕ್ಕಳಿಗೆ ಸಂಖ್ಯೆಗಳು, ವಂದನೆಗಳು ಮತ್ತು ಸೂಚನೆಗಳ ಸುಲಭ ಕಾರ್ಡ್‌ಗಳು.",
        savedCount: "ಉಳಿಸಲಾದ ಪಾಠ ಕಾರ್ಡ್‌ಗಳು",
        activePair: "ಸಕ್ರಿಯ ಭಾಷಾ ಸೇತು",
        recommendedToday: "ಇಂದಿನ ತರಗತಿಯ ಪ್ರಮುಖ ಸೂಚನೆಗಳು"
      },
      translate: {
        sourceLabel: "ಶಿಕ್ಷಕರು ಮಾತನಾಡುತ್ತಾರೆ / ಬರೆಯುತ್ತಾರೆ",
        targetLabel: "ವಿದ್ಯಾರ್ಥಿ ಕೇಳುತ್ತಾರೆ ಮತ್ತು ನೋಡುತ್ತಾರೆ",
        typePlaceholder: "ತರಗತಿಯ ಸೂಚನೆಯನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ (ಉದಾ: ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ)...",
        tapToSpeak: "ಮಾತನಾಡಲು ಒತ್ತಿರಿ",
        listening: "ಆಲಿಸುತ್ತಿದೆ...",
        speakingOutput: "ಅನುವಾದವನ್ನು ಓದಲಾಗುತ್ತಿದೆ...",
        simplifiedBadge: "ತರಗತಿ 1-5 ಮಕ್ಕಳ ಸುಲಭ ಭಾಷೆ",
        recentExchanges: "ಅಧಿವೇಶನದ ವಿವರ",
        clearAll: "ಅಳಿಸಿ",
        endSession: "ಅಧಿವೇಶನ ಮುಕ್ತಾಯ",
        swap: "ದಿಕ್ಕನ್ನು ಬದಲಾಯಿಸಿ",
        replayAudio: "ಮತ್ತೆ ಕೇಳಿ"
      },
      offline: {
        offlineNotice: "ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ",
        offlineDesc: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಉಳಿಸಿದ ಪಾಠಗಳು ಲಭ್ಯವಿರುತ್ತವೆ."
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
