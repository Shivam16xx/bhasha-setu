export const SEED_SCHOOLS = [
  {
    id: "sch-1",
    name: "Government Primary School, Malleshwaram",
    district: "Bengaluru North",
    state: "Karnataka",
    udiseCode: "29280600101",
    totalTeachers: 12,
    activeGrades: "Classes 1-5"
  },
  {
    id: "sch-2",
    name: "Government Model Higher Primary School, Jayanagar",
    district: "Bengaluru South",
    state: "Karnataka",
    udiseCode: "29280700204",
    totalTeachers: 16,
    activeGrades: "Classes 1-5"
  },
  {
    id: "sch-3",
    name: "Govt Higher Primary School, Kuvempunagar",
    district: "Mysuru",
    state: "Karnataka",
    udiseCode: "29260100412",
    totalTeachers: 9,
    activeGrades: "Classes 1-5"
  },
  {
    id: "sch-4",
    name: "Sarvodaya Kanya Vidyalaya, Malviya Nagar",
    district: "South Delhi",
    state: "Delhi",
    udiseCode: "07070100123",
    totalTeachers: 22,
    activeGrades: "Classes 1-5"
  },
  {
    id: "sch-5",
    name: "Sarvodaya Bal Vidyalaya, Civil Lines",
    district: "Central Delhi",
    state: "Delhi",
    udiseCode: "07020100456",
    totalTeachers: 18,
    activeGrades: "Classes 1-5"
  },
  {
    id: "sch-6",
    name: "Govt Model Primary School, Dharwad Rural",
    district: "Dharwad",
    state: "Karnataka",
    udiseCode: "29090200871",
    totalTeachers: 11,
    activeGrades: "Classes 1-5"
  },
  {
    id: "sch-7",
    name: "Govt Primary School, Belagavi Cantt",
    district: "Belagavi",
    state: "Karnataka",
    udiseCode: "29010300982",
    totalTeachers: 14,
    activeGrades: "Classes 1-5"
  }
];

export const SEED_LESSONS = [
  // Numbers
  {
    id: "num-1",
    category: "numbers",
    grade: 1,
    english: { text: "One", phonetic: "Wun" },
    hindi: { text: "एक", phonetic: "Ek" },
    kannada: { text: "ಒಂದು", phonetic: "Ondu" },
    illustration: "number-1"
  },
  {
    id: "num-2",
    category: "numbers",
    grade: 1,
    english: { text: "Two", phonetic: "Too" },
    hindi: { text: "दो", phonetic: "Do" },
    kannada: { text: "ಎರಡು", phonetic: "Eradu" },
    illustration: "number-2"
  },
  {
    id: "num-3",
    category: "numbers",
    grade: 1,
    english: { text: "Three", phonetic: "Three" },
    hindi: { text: "तीन", phonetic: "Teen" },
    kannada: { text: "ಮೂರು", phonetic: "Mooru" },
    illustration: "number-3"
  },
  {
    id: "num-4",
    category: "numbers",
    grade: 1,
    english: { text: "Four", phonetic: "For" },
    hindi: { text: "चार", phonetic: "Chaar" },
    kannada: { text: "ನಾಲ್ಕು", phonetic: "Naalku" },
    illustration: "number-4"
  },
  {
    id: "num-5",
    category: "numbers",
    grade: 1,
    english: { text: "Five", phonetic: "Fyv" },
    hindi: { text: "पाँच", phonetic: "Paanch" },
    kannada: { text: "ಐದು", phonetic: "Aidu" },
    illustration: "number-5"
  },
  {
    id: "num-6",
    category: "numbers",
    grade: 2,
    english: { text: "Ten", phonetic: "Ten" },
    hindi: { text: "दस", phonetic: "Das" },
    kannada: { text: "ಹತ್ತು", phonetic: "Hattu" },
    illustration: "number-10"
  },
  {
    id: "num-7",
    category: "numbers",
    grade: 3,
    english: { text: "Twenty", phonetic: "Twen-tee" },
    hindi: { text: "बीस", phonetic: "Bees" },
    kannada: { text: "ಇಪ್ಪತ್ತು", phonetic: "Ippattu" },
    illustration: "number-20"
  },

  // Greetings & Politeness
  {
    id: "greet-1",
    category: "greetings",
    grade: 1,
    english: { text: "Good morning", phonetic: "Good mor-ning" },
    hindi: { text: "शुभ प्रभात / नमस्ते", phonetic: "Shubh Prabhaat / Namaste" },
    kannada: { text: "ಶುಭೋದಯ / ನಮಸ್ಕಾರ", phonetic: "Shubhodaya / Namaskaara" },
    illustration: "sunrise"
  },
  {
    id: "greet-2",
    category: "greetings",
    grade: 1,
    english: { text: "Thank you", phonetic: "Thank yoo" },
    hindi: { text: "धन्यवाद", phonetic: "Dhanyavaad" },
    kannada: { text: "ಧನ್ಯವಾದಗಳು", phonetic: "Dhanyavaadagalu" },
    illustration: "folded-hands"
  },
  {
    id: "greet-3",
    category: "greetings",
    grade: 2,
    english: { text: "How are you?", phonetic: "How ahr yoo" },
    hindi: { text: "आप कैसे हैं? / तुम कैसे हो?", phonetic: "Aap kaise hain? / Tum kaise ho?" },
    kannada: { text: "ನೀವು ಹೇಗಿದ್ದೀರಿ? / ಹೇಗಿದ್ದೀಯಾ?", phonetic: "Neevu hegiddiri? / Hegiddiya?" },
    illustration: "smile"
  },
  {
    id: "greet-4",
    category: "greetings",
    grade: 1,
    english: { text: "Welcome", phonetic: "Wel-kuhm" },
    hindi: { text: "स्वागत है", phonetic: "Swaagat hai" },
    kannada: { text: "ಸುಸ್ವಾಗತ", phonetic: "Suswaagata" },
    illustration: "door-open"
  },
  {
    id: "greet-5",
    category: "greetings",
    grade: 2,
    english: { text: "Please come in", phonetic: "Pleeze kuhm in" },
    hindi: { text: "कृपया अंदर आइए", phonetic: "Kripya andar aaiye" },
    kannada: { text: "ದಯವಿಟ್ಟು ಒಳಗೆ ಬನ್ನಿ", phonetic: "Dayavittu olage banni" },
    illustration: "welcome-mat"
  },
  {
    id: "greet-6",
    category: "greetings",
    grade: 2,
    english: { text: "See you tomorrow", phonetic: "See yoo tuh-mor-oh" },
    hindi: { text: "कल मिलेंगे", phonetic: "Kal milenge" },
    kannada: { text: "ನಾಳೆ ಸಿಗೋಣ", phonetic: "Naale sigona" },
    illustration: "waving-hand"
  },

  // Classroom Instructions
  {
    id: "inst-1",
    category: "instructions",
    grade: 1,
    english: { text: "Please sit down", phonetic: "Pleeze sit down" },
    hindi: { text: "कृपया बैठ जाइए", phonetic: "Kripya baith jaaiye" },
    kannada: { text: "ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ", phonetic: "Dayavittu kulithukolli" },
    illustration: "chair"
  },
  {
    id: "inst-2",
    category: "instructions",
    grade: 1,
    english: { text: "Stand up quietly", phonetic: "Stand up kwy-it-lee" },
    hindi: { text: "शांति से खड़े हो जाइए", phonetic: "Shaanti se khade ho jaaiye" },
    kannada: { text: "ಶಾಂತವಾಗಿ ಎದ್ದು ನಿಲ್ಲಿ", phonetic: "Shaanthavaagi eddu nilli" },
    illustration: "person-standing"
  },
  {
    id: "inst-3",
    category: "instructions",
    grade: 2,
    english: { text: "Open your book", phonetic: "Oh-pen yor book" },
    hindi: { text: "अपनी किताब खोलिए", phonetic: "Apni kitaab kholiye" },
    kannada: { text: "ನಿಮ್ಮ ಪುಸ್ತಕವನ್ನು ತೆರೆಯಿರಿ", phonetic: "Nimma pustakavannu tereyiri" },
    illustration: "book-open"
  },
  {
    id: "inst-4",
    category: "instructions",
    grade: 2,
    english: { text: "Listen carefully", phonetic: "Lis-en kair-fuh-lee" },
    hindi: { text: "ध्यान से सुनिए", phonetic: "Dhyaan se suniye" },
    kannada: { text: "ಗಮನವಿಟ್ಟು ಕೇಳಿ", phonetic: "Gamanavittu keli" },
    illustration: "ear-listen"
  },
  {
    id: "inst-5",
    category: "instructions",
    grade: 1,
    english: { text: "Raise your hand", phonetic: "Rayz yor hand" },
    hindi: { text: "अपना हाथ उठाइए", phonetic: "Apna haath uthaiye" },
    kannada: { text: "ನಿಮ್ಮ ಕೈ ಎತ್ತಿ", phonetic: "Nimma kai etti" },
    illustration: "hand-raised"
  },
  {
    id: "inst-6",
    category: "instructions",
    grade: 2,
    english: { text: "Drink water", phonetic: "Drink wah-ter" },
    hindi: { text: "पानी पी लीजिए", phonetic: "Paani pee lijiye" },
    kannada: { text: "ನೀರು ಕುಡಿಯಿರಿ", phonetic: "Neeru kudiyiri" },
    illustration: "water-glass"
  },
  {
    id: "inst-7",
    category: "instructions",
    grade: 3,
    english: { text: "Write in your notebook", phonetic: "Ryt in yor noht-book" },
    hindi: { text: "अपनी कॉपी में लिखिए", phonetic: "Apni copy mein likhiye" },
    kannada: { text: "ನಿಮ್ಮ ನೋಟ್‌ಬುಕ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ", phonetic: "Nimma notebook-nalli bareyiri" },
    illustration: "pencil-writing"
  },
  {
    id: "inst-8",
    category: "instructions",
    grade: 1,
    english: { text: "Form a circle", phonetic: "Form uh sur-kuhl" },
    hindi: { text: "एक गोला बनाइए", phonetic: "Ek gola banaiye" },
    kannada: { text: "ವೃತ್ತಾಕಾರವಾಗಿ ನಿಲ್ಲಿ", phonetic: "Vrittaakaaravaagi nilli" },
    illustration: "circle-group"
  },

  // Basic Objects & Nature
  {
    id: "obj-1",
    category: "objects",
    grade: 1,
    english: { text: "Book", phonetic: "Book" },
    hindi: { text: "किताब / पुस्तक", phonetic: "Kitaab / Pustak" },
    kannada: { text: "ಪುಸ್ತಕ", phonetic: "Pustaka" },
    illustration: "book"
  },
  {
    id: "obj-2",
    category: "objects",
    grade: 1,
    english: { text: "Pencil", phonetic: "Pen-suhl" },
    hindi: { text: "पेंसिल", phonetic: "Pencil" },
    kannada: { text: "ಪೆನ್ಸಿಲ್ / ಸೀಸದ ಕಡ್ಡಿ", phonetic: "Pencil / Seesada kaddi" },
    illustration: "pencil"
  },
  {
    id: "obj-3",
    category: "objects",
    grade: 1,
    english: { text: "Tree", phonetic: "Tree" },
    hindi: { text: "पेड़ / वृक्ष", phonetic: "Ped / Vriksha" },
    kannada: { text: "ಮರ", phonetic: "Mara" },
    illustration: "tree"
  },
  {
    id: "obj-4",
    category: "objects",
    grade: 1,
    english: { text: "Water", phonetic: "Wah-ter" },
    hindi: { text: "पानी / जल", phonetic: "Paani / Jal" },
    kannada: { text: "ನೀರು", phonetic: "Neeru" },
    illustration: "water-drop"
  },
  {
    id: "obj-5",
    category: "objects",
    grade: 1,
    english: { text: "Sun", phonetic: "Suhn" },
    hindi: { text: "सूरज", phonetic: "Sooraj" },
    kannada: { text: "ಸೂರ್ಯ", phonetic: "Soorya" },
    illustration: "sun"
  },
  {
    id: "obj-6",
    category: "objects",
    grade: 2,
    english: { text: "School Bag", phonetic: "Skool bag" },
    hindi: { text: "बस्ता / स्कूल बैग", phonetic: "Basta / School bag" },
    kannada: { text: "ಶಾಲಾ ಬ್ಯಾಗ್ / ಚೀಲ", phonetic: "Shaala bag / Cheela" },
    illustration: "backpack"
  },
  {
    id: "obj-7",
    category: "objects",
    grade: 2,
    english: { text: "Blackboard", phonetic: "Blak-bord" },
    hindi: { text: "श्यामपट्ट / ब्लैकबोर्ड", phonetic: "Shyampatt / Blackboard" },
    kannada: { text: "ಕಪ್ಪು ಹಲಗೆ", phonetic: "Kappu halage" },
    illustration: "chalkboard"
  },
  {
    id: "obj-8",
    category: "objects",
    grade: 3,
    english: { text: "Desk", phonetic: "Desk" },
    hindi: { text: "मेज़", phonetic: "Mez" },
    kannada: { text: "ಮೇಜು", phonetic: "Meju" },
    illustration: "desk-table"
  }
];

export const SEED_TEACHERS = [
  {
    id: "tch-101",
    name: "Smt. Ananya Rao",
    email: "ananya.rao@edu.karnataka.gov.in",
    schoolId: "sch-1",
    schoolName: "Government Primary School, Malleshwaram",
    district: "Bengaluru North",
    primaryLanguage: "kn",
    targetLanguage: "hi",
    registeredDate: "2026-06-10",
    lastActive: "Today at 09:45 AM",
    totalSessions: 42,
    totalExchanges: 310
  },
  {
    id: "tch-102",
    name: "Shri Ramesh Sharma",
    email: "ramesh.sharma@edudel.nic.in",
    schoolId: "sch-4",
    schoolName: "Sarvodaya Kanya Vidyalaya, Malviya Nagar",
    district: "South Delhi",
    primaryLanguage: "hi",
    targetLanguage: "kn",
    registeredDate: "2026-06-15",
    lastActive: "Yesterday at 02:15 PM",
    totalSessions: 38,
    totalExchanges: 284
  },
  {
    id: "tch-103",
    name: "Smt. Geetha K.",
    email: "geetha.k@edu.karnataka.gov.in",
    schoolId: "sch-3",
    schoolName: "Govt Higher Primary School, Kuvempunagar",
    district: "Mysuru",
    primaryLanguage: "kn",
    targetLanguage: "en",
    registeredDate: "2026-07-01",
    lastActive: "2 days ago",
    totalSessions: 29,
    totalExchanges: 195
  },
  {
    id: "tch-104",
    name: "Shri Sunil Verma",
    email: "sunil.verma@edudel.nic.in",
    schoolId: "sch-5",
    schoolName: "Sarvodaya Bal Vidyalaya, Civil Lines",
    district: "Central Delhi",
    primaryLanguage: "hi",
    targetLanguage: "en",
    registeredDate: "2026-05-20",
    lastActive: "Today at 08:30 AM",
    totalSessions: 51,
    totalExchanges: 412
  },
  {
    id: "tch-105",
    name: "Smt. Priya Deshmukh",
    email: "priya.deshmukh@edu.karnataka.gov.in",
    schoolId: "sch-7",
    schoolName: "Govt Primary School, Belagavi Cantt",
    district: "Belagavi",
    primaryLanguage: "kn",
    targetLanguage: "hi",
    registeredDate: "2026-07-12",
    lastActive: "3 days ago",
    totalSessions: 19,
    totalExchanges: 142
  }
];

export const SEED_ANALYTICS = {
  activeTeachers: 142,
  totalSchools: 36,
  totalDistricts: 8,
  totalExchanges: 4872,
  avgExchangesPerSession: 8.4,
  languagePairs: [
    { pair: "Hindi ↔ Kannada", percentage: 44, count: 2143 },
    { pair: "Kannada ↔ English", percentage: 28, count: 1364 },
    { pair: "Hindi ↔ English", percentage: 18, count: 876 },
    { pair: "Kannada ↔ Hindi (Peer)", percentage: 10, count: 489 }
  ],
  topCategories: [
    { category: "Classroom Instructions", usage: 42, count: 2046 },
    { category: "Greetings & Politeness", usage: 26, count: 1266 },
    { category: "Numbers & Counting", usage: 18, count: 877 },
    { category: "Basic Objects & Nature", usage: 14, count: 683 }
  ],
  weeklySessions: [
    { day: "Mon", sessions: 78, exchanges: 624 },
    { day: "Tue", sessions: 92, exchanges: 736 },
    { day: "Wed", sessions: 110, exchanges: 890 },
    { day: "Thu", sessions: 104, exchanges: 840 },
    { day: "Fri", sessions: 125, exchanges: 990 },
    { day: "Sat", sessions: 45, exchanges: 360 }
  ]
};
