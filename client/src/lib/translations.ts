export interface Translation {
  en: string;
  ar: string;
}

export const translations = {
  // Navigation
  "Food Security Jordan": {
    en: "Food Security Jordan",
    ar: "الأمن الغذائي في الأردن"
  },
  "Language": {
    en: "Language",
    ar: "اللغة"
  },
  "English": {
    en: "English",
    ar: "الإنجليزية"
  },
  "Arabic": {
    en: "العربية",
    ar: "العربية"
  },
  "Back to Home": {
    en: "← Back to Home",
    ar: "العودة للرئيسية ←"
  },
  
  // Home page
  "Exploring sustainable agriculture": {
    en: "Exploring sustainable agriculture, water management, and innovative farming solutions in one of the world's most water-scarce countries.",
    ar: "استكشاف الزراعة المستدامة وإدارة المياه والحلول الزراعية المبتكرة في واحدة من أكثر دول العالم شحاً في المياه."
  },
  "Key Statistics": {
    en: "Key Statistics",
    ar: "الإحصائيات الرئيسية"
  },
  "Agriculture GDP Contribution": {
    en: "Agriculture GDP Contribution",
    ar: "مساهمة الزراعة في الناتج المحلي"
  },
  "Water Used in Agriculture": {
    en: "Water Used in Agriculture",
    ar: "المياه المستخدمة في الزراعة"
  },
  "Per Capita Water Share": {
    en: "Per Capita Water Share",
    ar: "نصيب الفرد من المياه"
  },
  "Agricultural Workers": {
    en: "Agricultural Workers",
    ar: "العاملين في الزراعة"
  },
  
  // Sections
  "Agriculture Statistics": {
    en: "Agriculture Statistics",
    ar: "إحصائيات الزراعة"
  },
  "View Statistics →": {
    en: "View Statistics →",
    ar: "← عرض الإحصائيات"
  },
  "Irrigation Systems": {
    en: "Irrigation Systems",
    ar: "أنظمة الري"
  },
  "Learn More →": {
    en: "Learn More →",
    ar: "← تعرف على المزيد"
  },
  "Crops & Cultivation": {
    en: "Crops & Cultivation",
    ar: "المحاصيل والزراعة"
  },
  "Explore Crops →": {
    en: "Explore Crops →",
    ar: "← استكشف المحاصيل"
  },
  "Plants & Biodiversity": {
    en: "Plants & Biodiversity",
    ar: "النباتات والتنوع البيولوجي"
  },
  "Discover Plants →": {
    en: "Discover Plants →",
    ar: "← اكتشف النباتات"
  },
  "Vertical Farming": {
    en: "Vertical Farming",
    ar: "الزراعة العمودية"
  },
  "Innovation Hub →": {
    en: "Innovation Hub →",
    ar: "← مركز الابتكار"
  },
  "Plant Diseases": {
    en: "Plant Diseases",
    ar: "أمراض النباتات"
  },
  "Health Guide →": {
    en: "Health Guide →",
    ar: "← دليل الصحة"
  },
  
  // Contact
  "Get Involved": {
    en: "Get Involved",
    ar: "شارك معنا"
  },
  "Submit Feedback": {
    en: "Submit Feedback",
    ar: "أرسل ملاحظاتك"
  },
  "Submit Your Feedback": {
    en: "Submit Your Feedback",
    ar: "أرسل ملاحظاتك"
  },
  
  // Search and filters
  "Search crops...": {
    en: "Search crops...",
    ar: "البحث عن المحاصيل..."
  },
  "Search plants...": {
    en: "Search plants...",
    ar: "البحث عن النباتات..."
  },
  "All": {
    en: "All",
    ar: "الكل"
  },
  "Cereals": {
    en: "Cereals",
    ar: "الحبوب"
  },
  "Vegetables": {
    en: "Vegetables",
    ar: "الخضروات"
  },
  "Fruits": {
    en: "Fruits",
    ar: "الفواكه"
  },
  "Native": {
    en: "Native",
    ar: "محلية"
  },
  "Rare": {
    en: "Rare",
    ar: "نادرة"
  },
  "Endangered": {
    en: "Endangered",
    ar: "مهددة"
  },
  
  // Form
  "Full Name": {
    en: "Full Name",
    ar: "الاسم الكامل"
  },
  "Enter your full name": {
    en: "Enter your full name",
    ar: "أدخل اسمك الكامل"
  },
  "Email Address": {
    en: "Email Address",
    ar: "عنوان البريد الإلكتروني"
  },
  "Enter your email address": {
    en: "Enter your email address",
    ar: "أدخل عنوان بريدك الإلكتروني"
  },
  "Feedback Category": {
    en: "Feedback Category",
    ar: "فئة الملاحظات"
  },
  "Select a category": {
    en: "Select a category",
    ar: "اختر فئة"
  },
  "Subject": {
    en: "Subject",
    ar: "الموضوع"
  },
  "Brief subject of your feedback": {
    en: "Brief subject of your feedback",
    ar: "موضوع مختصر لملاحظاتك"
  },
  "Your Message": {
    en: "Your Message",
    ar: "رسالتك"
  },
  "Share your detailed feedback": {
    en: "Share your detailed feedback, suggestions, or experiences...",
    ar: "شارك ملاحظاتك أو اقتراحاتك أو تجاربك بالتفصيل..."
  }
};

export function t(key: string, language: 'en' | 'ar'): string {
  const translation = translations[key as keyof typeof translations];
  if (!translation) return key;
  return translation[language];
}
