const TESTS = [
  // ==================== تحاليل الدم ====================
  {
    id: "cbc",
    name: "صورة دم كاملة",
    en: "Complete Blood Count (CBC)",
    group: "تحاليل الدم",
  },
  { id: "esr", name: "سرعة الترسيب", en: "ESR", group: "تحاليل الدم" },
  {
    id: "blood-group",
    name: "فصيلة الدم وعامل ريسس",
    en: "Blood Group & Rh",
    group: "تحاليل الدم",
  },
  {
    id: "ferritin",
    name: "مخزون الحديد",
    en: "Serum Ferritin",
    group: "تحاليل الدم",
  },
  { id: "iron", name: "حديد الدم", en: "Serum Iron", group: "تحاليل الدم" },
  {
    id: "tibc",
    name: "السعة الكلية لارتباط الحديد",
    en: "TIBC",
    group: "تحاليل الدم",
  },
  {
    id: "reticulocytes",
    name: "الخلايا الشبكية",
    en: "Reticulocyte Count",
    group: "تحاليل الدم",
  },
  {
    id: "blood-smear",
    name: "فيلم دم",
    en: "Peripheral Blood Film",
    group: "تحاليل الدم",
  },
  {
    id: "eosinophils",
    name: "الخلايا الحمضية",
    en: "Eosinophil Count",
    group: "تحاليل الدم",
  },
  {
    id: "platelets",
    name: "عدد الصفائح الدموية",
    en: "Platelet Count",
    group: "تحاليل الدم",
  },
  {
    id: "hb",
    name: "نسبة الهيموجلوبين",
    en: "Hemoglobin (Hb)",
    group: "تحاليل الدم",
  },

  // ==================== تحاليل السكر ====================
  { id: "fbs", name: "سكر صائم", en: "Fasting Blood Sugar", group: "السكر" },
  { id: "rbs", name: "سكر عشوائي", en: "Random Blood Sugar", group: "السكر" },
  {
    id: "ppbs",
    name: "سكر فاطر بعد الأكل بساعتين",
    en: "2 Hours Postprandial Blood Sugar",
    group: "السكر",
  },
  { id: "hba1c", name: "السكر التراكمي", en: "HbA1c", group: "السكر" },
  {
    id: "ogtt",
    name: "اختبار تحمل الجلوكوز",
    en: "Oral Glucose Tolerance Test (OGTT)",
    group: "السكر",
  },
  {
    id: "insulin",
    name: "مستوى الإنسولين",
    en: "Serum Insulin",
    group: "السكر",
  },
  { id: "c-peptide", name: "تحليل سي بيبتيد", en: "C-Peptide", group: "السكر" },
  { id: "homa-ir", name: "مقاومة الإنسولين", en: "HOMA-IR", group: "السكر" },

  // ==================== وظائف الكبد ====================
  {
    id: "liver",
    name: "وظائف الكبد",
    en: "Liver Function Tests (LFTs)",
    group: "وظائف الكبد",
  },
  {
    id: "alt",
    name: "إنزيم الكبد ALT",
    en: "ALT (SGPT)",
    group: "وظائف الكبد",
  },
  {
    id: "ast",
    name: "إنزيم الكبد AST",
    en: "AST (SGOT)",
    group: "وظائف الكبد",
  },
  {
    id: "alp",
    name: "إنزيم الفوسفاتاز القلوي",
    en: "Alkaline Phosphatase (ALP)",
    group: "وظائف الكبد",
  },
  {
    id: "ggt",
    name: "إنزيم جاما جي تي",
    en: "Gamma GT (GGT)",
    group: "وظائف الكبد",
  },
  {
    id: "bilirubin",
    name: "الصفراء الكلية والمباشرة",
    en: "Total & Direct Bilirubin",
    group: "وظائف الكبد",
  },
  {
    id: "albumin",
    name: "ألبومين الدم",
    en: "Serum Albumin",
    group: "وظائف الكبد",
  },
  {
    id: "total-protein",
    name: "البروتين الكلي",
    en: "Total Protein",
    group: "وظائف الكبد",
  },

  // ==================== وظائف الكلى ====================
  {
    id: "kidney",
    name: "وظائف الكلى",
    en: "Kidney Function Tests",
    group: "وظائف الكلى",
  },
  {
    id: "creatinine",
    name: "كرياتينين الدم",
    en: "Serum Creatinine",
    group: "وظائف الكلى",
  },
  { id: "urea", name: "يوريا الدم", en: "Blood Urea", group: "وظائف الكلى" },
  {
    id: "bun",
    name: "نيتروجين اليوريا",
    en: "Blood Urea Nitrogen (BUN)",
    group: "وظائف الكلى",
  },
  { id: "uric", name: "حمض اليوريك", en: "Uric Acid", group: "وظائف الكلى" },
  {
    id: "egfr",
    name: "معدل الترشيح الكبيبي",
    en: "eGFR",
    group: "وظائف الكلى",
  },
  {
    id: "microalbumin",
    name: "ميكرو ألبومين البول",
    en: "Urine Microalbumin",
    group: "وظائف الكلى",
  },

  // ==================== الدهون ====================
  {
    id: "lipid",
    name: "تحليل دهون شامل",
    en: "Lipid Profile",
    group: "الدهون",
  },
  {
    id: "cholesterol",
    name: "الكوليسترول الكلي",
    en: "Total Cholesterol",
    group: "الدهون",
  },
  {
    id: "hdl",
    name: "الكوليسترول النافع",
    en: "HDL Cholesterol",
    group: "الدهون",
  },
  {
    id: "ldl",
    name: "الكوليسترول الضار",
    en: "LDL Cholesterol",
    group: "الدهون",
  },
  {
    id: "triglycerides",
    name: "الدهون الثلاثية",
    en: "Triglycerides",
    group: "الدهون",
  },
  {
    id: "vldl",
    name: "الكوليسترول شديد انخفاض الكثافة",
    en: "VLDL Cholesterol",
    group: "الدهون",
  },

  // ==================== الهرمونات ====================
  {
    id: "tsh",
    name: "الهرمون المحفز للغدة الدرقية",
    en: "TSH",
    group: "الهرمونات",
  },
  {
    id: "t3t4",
    name: "هرمونات الغدة الدرقية",
    en: "Free T3 & Free T4",
    group: "الهرمونات",
  },
  {
    id: "ft3",
    name: "هرمون الغدة الدرقية T3",
    en: "Free T3",
    group: "الهرمونات",
  },
  {
    id: "ft4",
    name: "هرمون الغدة الدرقية T4",
    en: "Free T4",
    group: "الهرمونات",
  },
  {
    id: "anti-tpo",
    name: "الأجسام المضادة للغدة الدرقية",
    en: "Anti-TPO",
    group: "الهرمونات",
  },
  {
    id: "prolactin",
    name: "هرمون الحليب",
    en: "Prolactin",
    group: "الهرمونات",
  },
  {
    id: "testosterone",
    name: "هرمون التستوستيرون",
    en: "Total Testosterone",
    group: "الهرمونات",
  },
  {
    id: "free-testosterone",
    name: "التستوستيرون الحر",
    en: "Free Testosterone",
    group: "الهرمونات",
  },
  { id: "fsh", name: "هرمون تنشيط الحويصلات", en: "FSH", group: "الهرمونات" },
  { id: "lh", name: "الهرمون اللوتيني", en: "LH", group: "الهرمونات" },
  {
    id: "estradiol",
    name: "هرمون الإستروجين",
    en: "Estradiol (E2)",
    group: "الهرمونات",
  },
  {
    id: "progesterone",
    name: "هرمون البروجستيرون",
    en: "Progesterone",
    group: "الهرمونات",
  },
  {
    id: "amh",
    name: "مخزون المبيض",
    en: "Anti-Mullerian Hormone (AMH)",
    group: "الهرمونات",
  },
  {
    id: "cortisol",
    name: "هرمون الكورتيزول",
    en: "Cortisol",
    group: "الهرمونات",
  },
  {
    id: "dhea",
    name: "هرمون ديهيدرو إيبي أندروستيرون",
    en: "DHEA-S",
    group: "الهرمونات",
  },
  { id: "hcg", name: "اختبار الحمل بالدم", en: "Beta HCG", group: "الهرمونات" },

  // ==================== الفيتامينات والمعادن ====================
  {
    id: "vitd",
    name: "فيتامين د",
    en: "Vitamin D (25-OH)",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "b12",
    name: "فيتامين ب12",
    en: "Vitamin B12",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "folate",
    name: "حمض الفوليك",
    en: "Folic Acid",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "vitamin-a",
    name: "فيتامين أ",
    en: "Vitamin A",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "calcium",
    name: "كالسيوم الدم",
    en: "Serum Calcium",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "ionized-calcium",
    name: "الكالسيوم المتأين",
    en: "Ionized Calcium",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "magnesium",
    name: "ماغنسيوم الدم",
    en: "Serum Magnesium",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "phosphorus",
    name: "الفوسفور",
    en: "Serum Phosphorus",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "zinc",
    name: "الزنك",
    en: "Serum Zinc",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "sodium",
    name: "الصوديوم",
    en: "Serum Sodium",
    group: "الفيتامينات والمعادن",
  },
  {
    id: "potassium",
    name: "البوتاسيوم",
    en: "Serum Potassium",
    group: "الفيتامينات والمعادن",
  },

  // ==================== المناعة والالتهابات ====================
  {
    id: "crp",
    name: "بروتين سي التفاعلي",
    en: "CRP",
    group: "المناعة والالتهابات",
  },
  {
    id: "hs-crp",
    name: "بروتين سي التفاعلي عالي الحساسية",
    en: "High Sensitivity CRP",
    group: "المناعة والالتهابات",
  },
  {
    id: "rf",
    name: "عامل الروماتويد",
    en: "Rheumatoid Factor (RF)",
    group: "المناعة والالتهابات",
  },
  {
    id: "ana",
    name: "الأجسام المضادة للنواة",
    en: "ANA",
    group: "المناعة والالتهابات",
  },
  {
    id: "anti-ccp",
    name: "أجسام مضادة لالتهاب المفاصل",
    en: "Anti-CCP",
    group: "المناعة والالتهابات",
  },
  {
    id: "aso",
    name: "أجسام مضادة للميكروب السبحي",
    en: "ASO Titer",
    group: "المناعة والالتهابات",
  },
  {
    id: "complement-c3",
    name: "متمم المناعة C3",
    en: "Complement C3",
    group: "المناعة والالتهابات",
  },
  {
    id: "complement-c4",
    name: "متمم المناعة C4",
    en: "Complement C4",
    group: "المناعة والالتهابات",
  },
  {
    id: "ige",
    name: "الأجسام المضادة للحساسية",
    en: "Total IgE",
    group: "المناعة والالتهابات",
  },

  // ==================== السيولة والتجلط ====================
  {
    id: "pt",
    name: "زمن البروثرومبين",
    en: "Prothrombin Time (PT)",
    group: "السيولة والتجلط",
  },
  {
    id: "inr",
    name: "النسبة المعيارية الدولية",
    en: "INR",
    group: "السيولة والتجلط",
  },
  {
    id: "aptt",
    name: "زمن الثرومبوبلاستين الجزئي",
    en: "APTT",
    group: "السيولة والتجلط",
  },
  {
    id: "fibrinogen",
    name: "مادة الفيبرينوجين",
    en: "Fibrinogen",
    group: "السيولة والتجلط",
  },
  {
    id: "d-dimer",
    name: "تحليل دي دايمر",
    en: "D-Dimer",
    group: "السيولة والتجلط",
  },

  // ==================== الفيروسات ====================
  {
    id: "hbsag",
    name: "فيروس التهاب الكبد B",
    en: "HBsAg",
    group: "الفيروسات",
  },
  {
    id: "anti-hcv",
    name: "الأجسام المضادة لفيروس C",
    en: "Anti-HCV",
    group: "الفيروسات",
  },
  {
    id: "hiv",
    name: "فحص فيروس نقص المناعة",
    en: "HIV 1 & 2 Screening",
    group: "الفيروسات",
  },
  {
    id: "ebv",
    name: "فيروس إبشتاين بار",
    en: "EBV Antibodies",
    group: "الفيروسات",
  },
  {
    id: "cmv",
    name: "الفيروس المضخم للخلايا",
    en: "CMV IgG & IgM",
    group: "الفيروسات",
  },
  {
    id: "rubella",
    name: "الحصبة الألمانية",
    en: "Rubella IgG & IgM",
    group: "الفيروسات",
  },

  // ==================== تحاليل البول والبراز ====================
  {
    id: "urine",
    name: "تحليل بول كامل",
    en: "Complete Urine Analysis",
    group: "تحاليل البول والبراز",
  },
  {
    id: "urine-culture",
    name: "مزرعة بول",
    en: "Urine Culture",
    group: "تحاليل البول والبراز",
  },
  {
    id: "stool",
    name: "تحليل براز كامل",
    en: "Stool Analysis",
    group: "تحاليل البول والبراز",
  },
  {
    id: "stool-culture",
    name: "مزرعة براز",
    en: "Stool Culture",
    group: "تحاليل البول والبراز",
  },
  {
    id: "occult-blood",
    name: "دم خفي في البراز",
    en: "Fecal Occult Blood",
    group: "تحاليل البول والبراز",
  },
  {
    id: "h-pylori-stool",
    name: "جرثومة المعدة في البراز",
    en: "H. Pylori Stool Antigen",
    group: "تحاليل البول والبراز",
  },
  {
    id: "h-pylori-breath",
    name: "جرثومة المعدة بالنفس",
    en: "H. Pylori Breath Test",
    group: "تحاليل البول والبراز",
  },
  {
    id: "urine-protein",
    name: "نسبة البروتين في البول",
    en: "Urine Protein",
    group: "تحاليل البول والبراز",
  },
  {
    id: "urine-albumin-creatinine",
    name: "نسبة الألبومين إلى الكرياتينين في البول",
    en: "Urine Albumin/Creatinine Ratio",
    group: "تحاليل البول والبراز",
  },

  // ==================== تحاليل الجهاز الهضمي ====================
  {
    id: "calprotectin",
    name: "كالبروتكتين البراز",
    en: "Fecal Calprotectin",
    group: "تحاليل الجهاز الهضمي",
  },
  {
    id: "amylase",
    name: "إنزيم الأميليز",
    en: "Serum Amylase",
    group: "تحاليل الجهاز الهضمي",
  },
  {
    id: "lipase",
    name: "إنزيم الليبيز",
    en: "Serum Lipase",
    group: "تحاليل الجهاز الهضمي",
  },
  {
    id: "celiac",
    name: "تحليل حساسية القمح",
    en: "Anti-TTG IgA",
    group: "تحاليل الجهاز الهضمي",
  },

  // ==================== تحاليل الخصوبة ====================
  {
    id: "semen-analysis",
    name: "تحليل السائل المنوي",
    en: "Semen Analysis",
    group: "تحاليل الخصوبة",
  },
  {
    id: "semen-culture",
    name: "مزرعة السائل المنوي",
    en: "Semen Culture",
    group: "تحاليل الخصوبة",
  },
  {
    id: "post-coital",
    name: "اختبار ما بعد الجماع",
    en: "Post Coital Test",
    group: "تحاليل الخصوبة",
  },

  // ==================== تحاليل الأورام ====================
  {
    id: "psa",
    name: "دلالات أورام البروستاتا",
    en: "PSA",
    group: "دلالات الأورام",
  },
  {
    id: "free-psa",
    name: "دلالات أورام البروستاتا الحر",
    en: "Free PSA",
    group: "دلالات الأورام",
  },
  {
    id: "cea",
    name: "دلالات أورام القولون",
    en: "CEA",
    group: "دلالات الأورام",
  },
  { id: "afp", name: "دلالات أورام الكبد", en: "AFP", group: "دلالات الأورام" },
  {
    id: "ca125",
    name: "دلالات أورام المبيض",
    en: "CA 125",
    group: "دلالات الأورام",
  },
  {
    id: "ca153",
    name: "دلالات أورام الثدي",
    en: "CA 15-3",
    group: "دلالات الأورام",
  },
  {
    id: "ca199",
    name: "دلالات أورام البنكرياس",
    en: "CA 19-9",
    group: "دلالات الأورام",
  },
];
