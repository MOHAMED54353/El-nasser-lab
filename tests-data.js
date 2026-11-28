const TESTS = [
  // تحاليل الدم
  { id: "cbc", name: "صورة دم كاملة", en: "CBC", group: "تحاليل الدم" },
  { id: "esr", name: "سرعة الترسيب", en: "ESR", group: "تحاليل الدم" },
  {
    id: "blood-group",
    name: "فصيلة الدم",
    en: "Blood Group & Rh",
    group: "تحاليل الدم",
  },
  {
    id: "ferritin",
    name: "مخزون الحديد",
    en: "Ferritin",
    group: "تحاليل الدم",
  },

  // السكر
  { id: "fbs", name: "سكر صائم", en: "Fasting Blood Sugar", group: "السكر" },
  {
    id: "ppbs",
    name: "سكر فاطر (بعد الأكل بساعتين)",
    en: "2h Postprandial",
    group: "السكر",
  },
  { id: "hba1c", name: "السكر التراكمي", en: "HbA1c", group: "السكر" },

  // وظائف الأعضاء
  {
    id: "liver",
    name: "وظائف الكبد",
    en: "Liver Function Tests",
    group: "وظائف الأعضاء",
  },
  {
    id: "kidney",
    name: "وظائف الكلى",
    en: "Kidney Function Tests",
    group: "وظائف الأعضاء",
  },
  {
    id: "uric",
    name: "حمض اليوريك (النقرس)",
    en: "Uric Acid",
    group: "وظائف الأعضاء",
  },

  // الدهون
  { id: "lipid", name: "تحليل الدهون", en: "Lipid Profile", group: "الدهون" },

  // الهرمونات
  { id: "tsh", name: "تحليل الغدة الدرقية", en: "TSH", group: "الهرمونات" },
  {
    id: "t3t4",
    name: "هرمونات الغدة الدرقية",
    en: "Free T3 & T4",
    group: "الهرمونات",
  },
  { id: "hcg", name: "اختبار الحمل بالدم", en: "B-HCG", group: "الهرمونات" },

  // الفيتامينات
  { id: "vitd", name: "فيتامين د", en: "Vitamin D", group: "الفيتامينات" },
  { id: "b12", name: "فيتامين ب12", en: "Vitamin B12", group: "الفيتامينات" },

  // تحاليل عامة
  { id: "crp", name: "بروتين سي التفاعلي", en: "CRP", group: "تحاليل عامة" },
  {
    id: "urine",
    name: "تحليل بول كامل",
    en: "Urine Analysis",
    group: "تحاليل عامة",
  },
  {
    id: "stool",
    name: "تحليل براز",
    en: "Stool Analysis",
    group: "تحاليل عامة",
  },
];
