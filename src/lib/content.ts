// All page content lives here so it can be edited without touching layouts.
// Medical text is general information only — please have it reviewed before launch.

export type Specialty = {
  slug: string;
  name: string;
  arabic: string;
  short: string;
  image: string;
  icon: "brain" | "bone" | "baby" | "droplets" | "ribbon" | "heart" | "stomach" | "kidney" | "sparkles" | "liver" | "dental" | "checkup" | "spine";
  overview: string;
  conditions: string[];
  procedures: string[];
  stay: string;
};

export const specialties: Specialty[] = [
  {
    slug: "cardiology",
    name: "Cardiology",
    arabic: "أمراض القلب",
    short: "Heart care: check-ups, angioplasty, bypass and valve surgery.",
    image: "/images/cardiology.png",
    icon: "heart",
    overview:
      "Access experienced cardiologists and cardiac surgeons for diagnosis and treatment of heart conditions — including non-invasive options such as CARDIOSPEC ESMR™ where clinically suitable.",
    conditions: ["Coronary artery disease", "Angina", "Heart valve disease", "Arrhythmia", "Heart failure", "Congenital heart conditions"],
    procedures: ["Comprehensive cardiac check-up", "Angiography & angioplasty", "Bypass surgery (CABG)", "Valve repair/replacement", "Pacemaker implantation", "CARDIOSPEC ESMR™ therapy"],
    stay: "1–3 weeks depending on procedure",
  },
  {
    slug: "orthopaedics",
    name: "Orthopedics",
    arabic: "جراحة العظام والمفاصل",
    short: "Bone and joint care: joint replacement and sports injuries.",
    image: "/images/orthopaedics.png",
    icon: "bone",
    overview:
      "From knee and hip replacement to arthroscopy and spine care, we coordinate with orthopaedic surgeons who perform these procedures routinely, and plan your physiotherapy before you fly home.",
    conditions: ["Knee and hip arthritis", "Sports and ligament injuries", "Slipped or herniated disc", "Fractures and deformities", "Shoulder problems"],
    procedures: ["Total knee replacement", "Total hip replacement", "Arthroscopic (keyhole) surgery", "ACL reconstruction", "Spine surgery", "Non-surgical spinal decompression (DRX9000)"],
    stay: "2–4 weeks including initial physiotherapy",
  },
  {
    slug: "kidney",
    name: "Nephrology",
    arabic: "علاج الكلى",
    short: "Kidney care, dialysis and kidney transplant support.",
    image: "/images/kidney.png",
    icon: "droplets",
    overview:
      "We coordinate nephrology consultations, dialysis while you travel and evaluation for kidney transplant at accredited centres — including help with the documentation transplant programmes require.",
    conditions: ["Chronic kidney disease", "Kidney failure", "Glomerulonephritis", "Polycystic kidney disease"],
    procedures: ["Nephrology consultation", "Haemodialysis", "Kidney transplant evaluation", "Living-donor kidney transplant (as per Indian law)"],
    stay: "1–8 weeks depending on treatment",
  },
  {
    slug: "urology",
    name: "Urology",
    arabic: "المسالك البولية",
    short: "Urinary system care: kidney stones, prostate and urological surgery.",
    image: "/images/urology.jpg",
    icon: "kidney",
    overview:
      "Minimally invasive treatment for kidney stones, prostate conditions and other urological problems, with short hospital stays and quick recovery.",
    conditions: ["Kidney and ureteric stones", "Enlarged prostate (BPH)", "Urinary incontinence", "Prostate and bladder cancer"],
    procedures: ["Laser stone removal (RIRS / URS)", "PCNL", "Shock-wave lithotripsy (ESWL)", "TURP / HoLEP for prostate", "Robotic urological surgery"],
    stay: "3–10 days",
  },
  {
    slug: "neurology",
    name: "Neurology",
    arabic: "طب الأعصاب وإعادة التأهيل",
    short: "Brain and nerve care, with structured rehabilitation.",
    image: "/images/neurology.jpg",
    icon: "brain",
    overview:
      "We connect you with experienced neurologists, neurosurgeons and rehabilitation teams for conditions of the brain, spine and nervous system — from diagnosis through recovery and physiotherapy.",
    conditions: ["Stroke recovery", "Epilepsy", "Parkinson's disease", "Spinal cord injury", "Brain and spine tumours", "Chronic headache and migraine"],
    procedures: ["Neurological evaluation & imaging", "Minimally invasive spine surgery", "Brain tumour surgery", "Deep brain stimulation (DBS)", "Post-stroke rehabilitation programmes"],
    stay: "1–6 weeks depending on treatment and rehab plan",
  },
  {
    slug: "oncology",
    name: "Oncology",
    arabic: "علاج الأورام",
    short: "Cancer care: diagnosis, surgery, chemotherapy and radiation therapy.",
    image: "/images/oncology.jpg",
    icon: "ribbon",
    overview:
      "Cancer care needs speed and clarity. We help you get specialist opinions quickly, understand your treatment plan and costs, and stay supported through every cycle of therapy.",
    conditions: ["Breast cancer", "Head and neck cancer", "Blood cancers", "Lung cancer", "Gastrointestinal cancers", "Gynaecological cancers"],
    procedures: ["Second opinion & tumour board review", "Surgical oncology", "Chemotherapy & immunotherapy", "Radiation therapy", "PET-CT and advanced diagnostics"],
    stay: "Varies by treatment plan",
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    arabic: "أمراض الجهاز الهضمي",
    short: "Digestive system care and endoscopy.",
    image: "/images/gastro.jpg",
    icon: "stomach",
    overview:
      "We coordinate care for digestive and liver conditions with gastroenterologists, hepatologists and GI surgeons, including advanced endoscopy and liver transplant evaluation.",
    conditions: ["Acid reflux (GERD)", "Gallstones", "Liver disease", "Inflammatory bowel disease", "Pancreatitis"],
    procedures: ["Endoscopy & colonoscopy", "Laparoscopic gallbladder removal", "Hernia repair", "Liver transplant evaluation", "Bariatric (weight-loss) surgery"],
    stay: "3 days – 3 weeks",
  },
  {
    slug: "hepatology",
    name: "Hepatology",
    arabic: "أمراض الكبد",
    short: "Liver care: specialist consultation, diagnosis and treatment planning.",
    image: "/images/gastro.jpg",
    icon: "liver",
    overview:
      "We help you consult liver specialists in Bangalore and coordinate the tests, appointments and hospital visits your doctor recommends.",
    conditions: ["Fatty liver disease", "Hepatitis", "Cirrhosis", "Liver tumours"],
    procedures: ["Hepatology consultation", "Liver function tests & imaging", "Ongoing liver disease management", "Liver transplant evaluation"],
    stay: "Varies by treatment plan",
  },
  {
    slug: "dental",
    name: "Dental Care",
    arabic: "العناية بالأسنان",
    short: "Dental consultation, restorative and cosmetic dentistry.",
    image: "/images/lobby.jpg",
    icon: "dental",
    overview:
      "We arrange appointments with qualified dentists and help you plan dental visits around your travel, whether you come for dental care alone or alongside another treatment.",
    conditions: ["Missing teeth", "Tooth decay and damage", "Gum disease", "Misaligned teeth"],
    procedures: ["Dental check-up & cleaning", "Dental implants", "Crowns & bridges", "Root canal treatment", "Teeth straightening", "Teeth whitening"],
    stay: "Varies by treatment plan",
  },
  {
    slug: "health-checkups",
    name: "General & Preventive Health Checkups",
    arabic: "الفحوصات الصحية العامة والوقائية",
    short: "Routine and preventive checkups for you and your family.",
    image: "/images/lobby.jpg",
    icon: "checkup",
    overview:
      "We book general and preventive health checkups for patients and accompanying family members, and help arrange specialist consultations if your results need follow-up.",
    conditions: ["Routine health review", "Family history of illness", "Diabetes and blood pressure checks", "Review before planned treatment"],
    procedures: ["General physician consultation", "Blood and urine tests", "Heart health screening", "Imaging, if advised by the doctor"],
    stay: "Varies by treatment plan",
  },
  {
    slug: "spine",
    name: "Spine Treatment",
    arabic: "علاج العمود الفقري",
    short: "Back, neck and spine care, surgical and non-surgical.",
    image: "/images/drx9000.png",
    icon: "spine",
    overview:
      "We coordinate consultations with spine specialists who review your scans and advise on suitable options, from physiotherapy and non-surgical decompression to surgery where it is needed.",
    conditions: ["Slipped or herniated disc", "Sciatica", "Chronic back and neck pain", "Spinal stenosis"],
    procedures: ["Spine specialist consultation", "MRI and scan review", "Non-surgical spinal decompression (DRX9000)", "Minimally invasive spine surgery", "Physiotherapy & rehabilitation"],
    stay: "Varies by treatment plan",
  },
  {
    slug: "infertility",
    name: "Fertility & Women's Healthcare",
    arabic: "الخصوبة وصحة المرأة",
    short: "IVF, fertility assessment and women's health.",
    image: "/images/infertility.jpg",
    icon: "baby",
    overview:
      "Discreet, compassionate fertility and gynaecology care. We arrange consultations with fertility specialists and gynaecologists and help you plan each cycle around your travel.",
    conditions: ["Male and female infertility", "PCOS", "Endometriosis", "Uterine fibroids", "Recurrent pregnancy loss"],
    procedures: ["IVF / ICSI", "IUI", "Fertility assessment", "Laparoscopic gynaecological surgery", "Hysterectomy"],
    stay: "2–6 weeks depending on cycle",
  },
  {
    slug: "cosmetic",
    name: "Cosmetic Surgery",
    arabic: "جراحة التجميل",
    short: "Aesthetic and reconstructive procedures.",
    image: "/images/cosmetic.jpg",
    icon: "sparkles",
    overview:
      "We connect you with qualified plastic and cosmetic surgeons for aesthetic and reconstructive procedures, with private recovery stays and follow-up before you return home.",
    conditions: ["Body contouring", "Facial aesthetics", "Hair loss", "Post-weight-loss skin", "Reconstructive needs"],
    procedures: ["Rhinoplasty", "Liposuction", "Abdominoplasty", "Hair transplant", "Breast surgery", "Facial rejuvenation"],
    stay: "1–3 weeks",
  },
];

export type Treatment = {
  slug: string;
  name: string;
  arabic: string;
  tagline: string;
  image: string;
  overview: string;
  howItWorks: string[];
  suitableFor: string[];
  benefits: string[];
  related: string; // specialty slug
};

export const treatments: Treatment[] = [
  {
    slug: "drx9000-spinal-care",
    name: "DRX9000® Spinal Care",
    arabic: "علاج العمود الفقري DRX9000",
    tagline: "Non-surgical spinal decompression for back and neck pain.",
    image: "/images/drx9000.png",
    overview:
      "The DRX9000® is a computer-controlled, non-surgical spinal decompression system. It gently stretches the spine in controlled cycles to relieve pressure on discs and nerves — an option many patients explore before considering surgery.",
    howItWorks: [
      "Specialist assessment and review of your MRI / X-ray",
      "You lie comfortably on the DRX9000 table, fully clothed",
      "Computer-controlled cycles of gentle traction and relaxation",
      "A series of sessions over several weeks, as advised by the doctor",
    ],
    suitableFor: ["Herniated or bulging discs", "Degenerative disc disease", "Sciatica", "Chronic lower back pain", "Facet syndrome"],
    benefits: ["Non-surgical and drug-free", "No incisions or anaesthesia", "Sessions are typically painless", "Walk out after each session"],
    related: "orthopaedics",
  },
  {
    slug: "cardiospec-esmr",
    name: "CARDIOSPEC ESMR™",
    arabic: "علاج القلب كارديوسبك",
    tagline: "Non-invasive shock-wave therapy for chronic angina.",
    image: "/images/esmr.png",
    overview:
      "CARDIOSPEC™ Extracorporeal Shockwave Myocardial Revascularization (ESMR) uses low-intensity acoustic waves directed at the heart from outside the body. It is designed to support the growth of new small blood vessels in areas with poor blood flow, and may help patients with chronic angina who are not suited to further procedures.",
    howItWorks: [
      "Cardiologist evaluation and imaging to map affected areas",
      "Low-intensity shock waves applied from outside the chest",
      "Each session is done while you rest — no anaesthesia",
      "A course of sessions over several weeks, as advised",
    ],
    suitableFor: ["Chronic stable angina", "Patients not suited to more stents or bypass", "Refractory angina"],
    benefits: ["Non-invasive — no surgery or catheters", "Outpatient sessions", "No recovery downtime", "Can complement medication"],
    related: "cardiology",
  },
  {
    slug: "regenerative-therapies",
    name: "Regenerative Therapies",
    arabic: "العلاجات التجديدية",
    tagline: "Advanced protocols that support the body's natural healing.",
    image: "/images/regenerative.png",
    overview:
      "Regenerative medicine uses treatments such as platelet-rich plasma (PRP) and other biologic therapies to support tissue repair. We connect you with specialists who assess whether these approaches are appropriate for your condition.",
    howItWorks: [
      "Specialist consultation and diagnostic review",
      "Personalised protocol recommended by the doctor",
      "Minimally invasive procedure, usually same-day",
      "Follow-up plan including physiotherapy where needed",
    ],
    suitableFor: ["Joint and cartilage problems", "Tendon and ligament injuries", "Selected orthopaedic conditions", "Wound healing support"],
    benefits: ["Minimally invasive", "Uses your body's own healing response", "Short recovery time", "May reduce need for surgery in selected cases"],
    related: "orthopaedics",
  },
];

export const services = [
  { title: "Hospital Arrangements", text: "We help patients find suitable hospitals and specialized medical centres according to their treatment requirements and coordinate with hospital teams.", icon: "hospital" },
  { title: "Doctor Appointments", text: "We coordinate appointments with experienced and qualified doctors across different medical specialties, helping patients access the right consultations.", icon: "stethoscope" },
  { title: "Airport Pickup & Drop", text: "Our team arranges convenient airport pickup and drop-off services to make arrival and departure comfortable and hassle-free.", icon: "plane" },
  { title: "Accommodation Assistance", text: "We help arrange comfortable accommodation options, including hotels and serviced apartments with 1BHK, 2BHK and 3BHK options for patients and families.", icon: "hotel" },
  { title: "Arabic Translation & Language Support", text: "Our Arabic language assistance helps patients communicate with doctors, hospital staff and coordinators more comfortably throughout their medical journey.", icon: "languages" },
  { title: "Personal Patient Assistance", text: "We provide personalized assistance with hospital visits, appointments, documentation coordination and other essential arrangements.", icon: "assistance" },
  { title: "24/7 Patient Support", text: "Our support team remains available to assist patients and their families with coordination and guidance throughout their stay in India.", icon: "support" },
  { title: "Local Transportation", text: "We arrange comfortable transportation for hospital visits, medical appointments, accommodation transfers and other essential travel requirements.", icon: "car" },
] as const;

export const steps = [
  { title: "Contact Us", text: "Share your medical requirements and reports with our team." },
  { title: "Medical Coordination", text: "We coordinate with suitable hospitals and doctors for consultation and treatment options." },
  { title: "Travel Arrangements", text: "We assist with accommodation, airport transfers and other travel arrangements." },
  { title: "Hospital Assistance", text: "We help coordinate appointments and support you during your hospital visits." },
  { title: "Stay & Support", text: "Our team assists with your daily requirements throughout your stay in India." },
  { title: "Follow-up Assistance", text: "We help coordinate follow-up appointments and communication with healthcare providers." },
];

export const whyUs = [
  "Personalized patient assistance",
  "Hospital and doctor appointment coordination",
  "Comfortable accommodation arrangements",
  "Airport pickup and drop facilities",
  "Arabic language assistance",
  "Dedicated patient coordinators",
  "Convenient local transportation",
  "Support throughout your stay in India",
];

export type Video = { id: string; title: string };
export const testimonials: Record<"success" | "hospital" | "treatments", { label: string; videos: Video[] }> = {
  success: {
    label: "Success Stories",
    videos: [
      { id: "2_33ef0d4KE", title: "Safe and Reliable Medical Tourism — Real Experience" },
      { id: "YWmNbR2sAvY", title: "Why International Patients Choose SHT Health Care" },
      { id: "hpa85Yx9ZA8", title: "Trusted Medical Support in India — Patient Review" },
      { id: "pdU1_xg6cSg", title: "Patient Testimony: Trust & Reliability" },
      { id: "t9wilKlb_0M", title: "Excellence in Medical Tourism — Patient Journey" },
      { id: "SEPFMXGOYHQ", title: "Real Patient Experience in India" },
      { id: "49djlNBcigE", title: "Patient-Centred Healthcare Coordination" },
      { id: "7FDSfwPjQTc", title: "International Patient Feedback & Support" },
      { id: "NHlw6hlNZ2U", title: "Medical Travel Made Simple — Testimonial" },
      { id: "QPZtnsn8Yys", title: "Healthcare Without Borders — Recovery Story" },
      { id: "msO2w4orNbA", title: "Consultation to Recovery — Full Testimonial" },
      { id: "o29on4m0btg", title: "Complete Medical Tourism Experience Story" },
      { id: "OnHofv9lAhs", title: "Seamless Medical Journey in India" },
      { id: "3Wv80IFsDwc", title: "Patient Experience with SHT Health Care Services" },
      { id: "yIKGay04-Xg", title: "Patient Testimonial from Saudi Arabia" },
    ],
  },
  hospital: {
    label: "Hospital Tours",
    videos: [
      { id: "wft6b_eSJb8", title: "Hospital & Doctor Coordination in India" },
      { id: "puMpQqf_tgM", title: "Modern Hospital Infrastructure & Facilities" },
      { id: "73-pDRVrM1E", title: "Medical Tourism: Trusted Hospital Partners" },
    ],
  },
  treatments: {
    label: "Treatments",
    videos: [
      { id: "6j_QnR0Ejjc", title: "Advanced Medical Treatment Support" },
      { id: "9Eb2wsNmcNk", title: "Specialized Treatment Services for Patients" },
      { id: "L1D8DQVShDY", title: "India Treatment Coordination & Care" },
    ],
  },
};

export const galleryImages = Array.from({ length: 25 }, (_, i) => ({
  src: `/images/gallery/g${i + 10}.jpg`,
  alt: `SHT Health Care patient care moment ${i + 1}`,
}));

export const faqs = [
  {
    q: "How much does treatment in India cost?",
    a: "Costs depend on the treatment, hospital and length of stay. Share your reports with us and we will get a written estimate from the hospital before you travel — free of charge.",
  },
  {
    q: "Do you charge patients for your coordination service?",
    a: "Your first consultation, report review and hospital estimate are free. We will explain clearly if any service carries a fee before you commit to anything.",
  },
  {
    q: "How do I get a medical visa for India?",
    a: "India offers an e-Medical Visa for patients and an e-Medical Attendant Visa for family members. Once your hospital is confirmed, we send the invitation letter and guide you through the online application.",
  },
  {
    q: "Can my family travel with me?",
    a: "Yes. Up to two attendants can usually travel on attendant visas. We arrange family-friendly accommodation close to the hospital.",
  },
  {
    q: "Will someone speak Arabic with me?",
    a: "Yes. Our coordinators speak Arabic and English and can accompany you to consultations so nothing is lost in translation.",
  },
  {
    q: "What happens after I return home?",
    a: "We arrange follow-up consultations with your doctor — online or in person — and help you get reports and prescriptions you need.",
  },
];

export const regions = [
  { slug: "saudi-arabia", name: "Saudi Arabia", arabic: "المملكة العربية السعودية", flag: "🇸🇦" },
  { slug: "oman", name: "Oman", arabic: "سلطنة عُمان", flag: "🇴🇲" },
  { slug: "uae", name: "UAE", arabic: "الإمارات العربية المتحدة", flag: "🇦🇪" },
  { slug: "kuwait", name: "Kuwait", arabic: "الكويت", flag: "🇰🇼" },
  { slug: "qatar", name: "Qatar", arabic: "قطر", flag: "🇶🇦" },
  { slug: "bahrain", name: "Bahrain", arabic: "البحرين", flag: "🇧🇭" },
  { slug: "africa", name: "Africa", arabic: "أفريقيا", flag: "🌍" },
];

/** Countries named in "Countries We Welcome". Africa keeps its own page but is not listed there. */
export const welcomeCountries = regions.filter((r) => r.slug !== "africa");

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  body: string; // simple HTML
};

export const posts: Post[] = [
  {
    slug: "planning-medical-treatment-in-india-from-gcc",
    title: "Planning Medical Treatment in India from the GCC: A Step-by-Step Guide",
    excerpt: "From sharing your reports to flying home, here is what the medical travel journey to India looks like — and how to prepare.",
    date: "2026-11-20",
    readTime: "6 min read",
    image: "/images/international-patient.png",
    body: `
<p>Every year, many families from Saudi Arabia, the UAE, Oman and other GCC countries travel to India for specialist treatment. Good planning makes the journey calmer and safer. Here is how it usually works.</p>
<h2>1. Gather your medical reports</h2>
<p>Collect recent reports, scans (MRI, CT, X-ray), blood tests and a summary from your current doctor. Clear photos or PDFs are enough to start.</p>
<h2>2. Get a specialist opinion and written estimate</h2>
<p>Share your reports with a coordinator, who forwards them to suitable specialists. Ask for a written estimate that lists the procedure, expected hospital stay, room type and what is not included.</p>
<h2>3. Apply for your medical visa</h2>
<p>India offers an e-Medical Visa for patients and an e-Medical Attendant Visa for family members. You will need an invitation letter from the hospital. Always check the latest rules on the official Indian visa website.</p>
<h2>4. Plan travel and accommodation</h2>
<ul><li>Book flights once the hospital confirms your dates</li><li>Arrange airport pickup in advance</li><li>Choose a hotel or service apartment close to the hospital</li></ul>
<h2>5. During treatment</h2>
<p>A coordinator can accompany you to appointments, help with interpretation and keep your family informed.</p>
<h2>6. Recovery and follow-up</h2>
<p>Before you fly home, make sure you have your discharge summary, prescriptions and a follow-up plan with your doctor.</p>
<p><strong>Need help?</strong> Message our team on WhatsApp and we will guide you through each step.</p>`,
  },
  {
    slug: "what-is-drx9000-spinal-decompression",
    title: "What Is DRX9000® Non-Surgical Spinal Decompression?",
    excerpt: "A look at how the DRX9000 works, who it may help, and what to expect from a course of sessions.",
    date: "2026-11-12",
    readTime: "5 min read",
    image: "/images/drx9000.png",
    body: `
<p>Back and neck pain caused by disc problems is one of the most common reasons people seek specialist care. For some patients, non-surgical spinal decompression is an option worth discussing with a doctor.</p>
<h2>How does it work?</h2>
<p>The DRX9000® is a computer-controlled table that applies gentle, cycling traction to the spine. The aim is to reduce pressure on spinal discs and nerves, which may help relieve pain.</p>
<h2>Who may benefit?</h2>
<ul><li>Herniated or bulging discs</li><li>Degenerative disc disease</li><li>Sciatica</li><li>Chronic lower back pain</li></ul>
<h2>What to expect</h2>
<p>Treatment usually involves a series of sessions over several weeks. Sessions are done fully clothed and patients typically return to normal activities straight after.</p>
<h2>Is it right for me?</h2>
<p>Only a qualified doctor can decide after reviewing your MRI and history. Share your reports with us and we will arrange a specialist assessment.</p>`,
  },
  {
    slug: "packing-checklist-for-medical-travel",
    title: "Your Packing Checklist for Medical Travel to India",
    excerpt: "Documents, medicines and comfort items to bring so your hospital stay goes smoothly.",
    date: "2026-11-02",
    readTime: "4 min read",
    image: "/images/lobby.jpg",
    body: `
<p>Being organised before you travel lets you focus on your recovery. Use this checklist.</p>
<h2>Documents</h2>
<ul><li>Passport and printed medical visa</li><li>Hospital invitation letter and estimate</li><li>All medical reports, scans and current prescriptions</li><li>Insurance documents, if applicable</li><li>Emergency contact details</li></ul>
<h2>Medicines</h2>
<ul><li>Enough regular medication for your full stay, plus extra</li><li>A list of medicines with doses, in English</li></ul>
<h2>Comfort items</h2>
<ul><li>Loose, comfortable clothing</li><li>Slippers and toiletries</li><li>Phone charger and an international adapter</li></ul>
<h2>Money</h2>
<p>Carry a card that works internationally and some cash for daily expenses. Your coordinator can help with local SIM cards and currency exchange.</p>`,
  },
];

export const disclaimer =
  "SHT Health Care Services coordinates access to hospitals, doctors and travel. Diagnosis, treatment plans and medical decisions are made by licensed doctors and hospitals. Information on this website is general and is not medical advice.";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
