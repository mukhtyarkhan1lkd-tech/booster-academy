/* वेबसाइट की सारी जानकारी इसी फ़ाइल में है।
   स्रोत: यूट्यूब चैनल, प्ले स्टोर और app.boosteracademy.in (22 दिसंबर 2026) */
const SITE = {
  repo: "mukhtyarkhan1lkd-tech/booster-academy",
  branch: "main",
  call: "9216261592",
  app: "https://play.google.com/store/apps/details?id=com.theboosternotes.app",
  web: "https://app.boosteracademy.in/new-courses",
  youtube: "https://www.youtube.com/@boosteracademyras",
  uploads: "UUEW8unPR9CqxGx53FLpBLvg"
};
const COURSES = [
  { id: 340, name: "अर्जुन बैच + टेस्ट सीरीज + मेंटरशिप", exam: "RAS", price: 16000 },
  { id: 330, name: "अर्जुन बैच, RAS Mains 2026", exam: "RAS", price: 10000 },
  { id: 281, name: "सामर्थ्य बैच, RAS फाउंडेशन 2027-28 (2 साल)", exam: "RAS", price: 20000 },
  { id: 320, name: "RAS All in One फाउंडेशन (किताबों के साथ)", exam: "RAS", price: 24999, mrp: 30000 },
  { id: 346, name: "प्रतिज्ञा 2.O, EO/RO फाउंडेशन बैच", exam: "EO / RO", price: 5000, mrp: 7999 },
  { id: 344, name: "प्रतिज्ञा 2.O + किताबें + टेस्ट सीरीज", exam: "EO / RO", price: 6500, mrp: 9999 },
  { id: 325, name: "1st Grade पेपर 1 (GK) फाउंडेशन", exam: "1st Grade", price: 5500 },
  { id: 326, name: "2nd Grade पेपर 1 (GK) फाउंडेशन", exam: "2nd Grade", price: 4599 },
  { id: 327, name: "1st + 2nd Grade GK कॉम्बो बैच", exam: "1st Grade, 2nd Grade", price: 7000 },
  { id: 269, name: "उड़ान बैच, CET + VDO + पटवार", exam: "पटवार / VDO", price: 2999 },
  { id: 332, name: "RAS Mains पेपर 1", exam: "Mains पेपर", price: 3000 },
  { id: 333, name: "RAS Mains पेपर 2", exam: "Mains पेपर", price: 3000 },
  { id: 331, name: "RAS Mains पेपर 3", exam: "Mains पेपर", price: 3000 },
  { id: 334, name: "RAS Mains पेपर 4", exam: "Mains पेपर", price: 3000 }
];
const EXAMS = [
  { name: "RAS", post: "भावी RAS अधिकारी", list: "PLIbDd4XTRf7c", free: "RAS Mains 2026 की तैयारी" },
  { name: "EO / RO", post: "भावी EO / RO", list: "PLUx7kgd2pqTI", free: "EO RO Part-B, कपिल सर" },
  { name: "PSI", post: "भावी सब इंस्पेक्टर", list: "PLP1H6Ep3SHis", free: "PSI रैपिड रिवीजन" },
  { name: "1st Grade", post: "भावी व्याख्याता", list: "PLcCbYXcneb28O_AUL6O30veInns8aWyEN", free: "1st Grade 2026" },
  { name: "2nd Grade", post: "भावी वरिष्ठ अध्यापक", list: "PLcCbYXcneb29VBJgogpHEc4OAl-GNVK4x", free: "2nd Grade 2026" },
  { name: "पटवार / VDO", post: "भावी पटवारी / VDO", list: "PLcCbYXcneb2_Uj8fJJwq2oVhA2DiuDfnD", free: "VDO की क्लास" }
];
/* हवा महल की 18 खिड़कियाँ: ऊपर से नीचे 3, 4, 5, 6 */
const WINDOWS = [
  ["राजस्थान करंट", "xShhCW9NNIY", "कपिल चौधरी सर"], ["राष्ट्रीय करंट", "fKT6_nX4F-w", "कपिल चौधरी सर"], ["आर्थिक समीक्षा", "yeL02tHjTCQ", "कपिल चौधरी सर"],
  ["कला एवं संस्कृति", "uHO0GSTqjyA", "गजेंद्र कविया सर"], ["राजस्थान इतिहास", "pQxEy7X3_CY", "गजेंद्र कविया सर"], ["राजस्थानी भाषा", "zSKMyDhOXIE", "गजेंद्र कविया सर"], ["विश्व इतिहास", "s41nfljsRqg", "डॉ. ऋतुराज सर"],
  ["प्राचीन भारत", "JwBiI2jfg7E", "डॉ. ऋतुराज सर"], ["आधुनिक भारत", "pNWFvlkSSi0", "Booster Academy"], ["भूगोल", "JHYwhmjgAsQ", "डॉ. राजेंद्र राठौड़ सर"], ["विज्ञान-तकनीक", "F-A2gPnlIFA", "Booster Academy"], ["गणित", "8tUzjaXfMI4", "सतवीर सर"],
  ["भौतिकी-रसायन", "wNVhJZHADv4", "संदीप शर्मा सर"], ["जीव विज्ञान", "kpLFqdKZhk4", "संदीप शर्मा सर"], ["नीतिशास्त्र", "hppcvV3m81Q", "डॉ. पुष्पा मैम"], ["हिंदी", "qJZw3iG3gq0", "राजेंद्र लांबा सर"], ["अंग्रेजी", "wKod2dA8KmI", "RP सर"], ["निबंध", "GZoqU2NFp0A", "विवेक सर"]
];
