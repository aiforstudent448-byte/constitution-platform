const express = require('express');
const router = express.Router();

// Static data
const ROLES = {
  citizen: { label: "Citizen", icon: "🇮🇳", color: "#e67e22" },
  educator: { label: "Educator", icon: "📚", color: "#27ae60" },
  legal_expert: { label: "Legal Expert", icon: "⚖️", color: "#2980b9" },
  admin: { label: "Administrator", icon: "🛡️", color: "#8e44ad" },
};

const CONSTITUTION_PARTS = [
  { part: "I", title: "The Union and its Territory", articles: "1–4", color: "#c0392b" },
  { part: "II", title: "Citizenship", articles: "5–11", color: "#e67e22" },
  { part: "III", title: "Fundamental Rights", articles: "12–35", color: "#f39c12" },
  { part: "IV", title: "Directive Principles of State Policy", articles: "36–51", color: "#27ae60" },
  { part: "IVA", title: "Fundamental Duties", articles: "51A", color: "#16a085" },
  { part: "V", title: "The Union Government", articles: "52–151", color: "#2980b9" },
  { part: "VI", title: "The States", articles: "152–237", color: "#8e44ad" },
  { part: "VII", title: "States in Part B (Repealed)", articles: "238", color: "#7f8c8d" },
  { part: "VIII", title: "Union Territories", articles: "239–242", color: "#2c3e50" },
  { part: "IX", title: "Panchayats", articles: "243–243O", color: "#d35400" },
  { part: "X", title: "Scheduled & Tribal Areas", articles: "244–244A", color: "#c0392b" },
  { part: "XI", title: "Relations between Union and States", articles: "245–263", color: "#1abc9c" },
  { part: "XII", title: "Finance, Property & Contracts", articles: "264–300A", color: "#e74c3c" },
];

const FUNDAMENTAL_RIGHTS = [
  { article: "Art. 14–18", right: "Right to Equality", icon: "⚖️",
    desc: "Equality before law, prohibition of discrimination on grounds of religion, race, caste, sex or place of birth. Abolition of untouchability and titles.",
    cases: ["Indra Sawhney v. Union of India (1992)", "Navtej Singh Johar v. Union of India (2018)"] },
  { article: "Art. 19–22", right: "Right to Freedom", icon: "🕊️",
    desc: "Freedom of speech & expression, assembly, association, movement, residence, and profession. Protection against arbitrary arrest.",
    cases: ["Romesh Thappar v. State of Madras (1950)", "Maneka Gandhi v. Union of India (1978)"] },
  { article: "Art. 23–24", right: "Right Against Exploitation", icon: "🚫",
    desc: "Prohibition of traffic in human beings, begar (forced labour), and child labour in hazardous industries.",
    cases: ["People's Union for Democratic Rights v. Union of India (1982)"] },
  { article: "Art. 25–28", right: "Right to Freedom of Religion", icon: "🕌",
    desc: "Freedom of conscience, right to freely profess, practice, and propagate religion. Manage religious affairs and no religious instruction in state institutions.",
    cases: ["S.R. Bommai v. Union of India (1994)", "Shirur Mutt Case (1954)"] },
  { article: "Art. 29–30", right: "Cultural & Educational Rights", icon: "🎓",
    desc: "Protection of interests of minorities. Right of minorities to establish and administer educational institutions.",
    cases: ["T.M.A. Pai Foundation v. State of Karnataka (2002)"] },
  { article: "Art. 32", right: "Right to Constitutional Remedies", icon: "🏛️",
    desc: "Right to move the Supreme Court for enforcement of Fundamental Rights. Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto.",
    cases: ["Romesh Thappar v. State of Madras (1950)", "ADM Jabalpur v. Shiv Kant Shukla (1976)"] },
];

const DUTIES = [
  { duty: "Abide by the Constitution and respect its ideals", icon: "📜" },
  { duty: "Cherish and follow the noble ideals of the freedom struggle", icon: "🏅" },
  { duty: "Uphold and protect the sovereignty, unity & integrity of India", icon: "🗺️" },
  { duty: "Defend the country and render national service when called upon", icon: "🪖" },
  { duty: "Promote harmony and the spirit of common brotherhood", icon: "🤝" },
  { duty: "Value and preserve the rich heritage of our composite culture", icon: "🎭" },
  { duty: "Protect and improve the natural environment", icon: "🌿" },
  { duty: "Develop the scientific temper and spirit of inquiry", icon: "🔬" },
  { duty: "Safeguard public property and abjure violence", icon: "🏗️" },
  { duty: "Strive towards excellence in all spheres of individual and collective activity", icon: "⭐" },
  { duty: "Provide opportunities for education to children between 6–14 years", icon: "📚" },
];

const QUIZ_QUESTIONS = [
  { q: "How many articles does the Indian Constitution originally have?", opts: ["395","448","400","350"], ans: 0 },
  { q: "Which part of the Constitution deals with Fundamental Rights?", opts: ["Part II","Part IV","Part III","Part V"], ans: 2 },
  { q: "Which article abolishes untouchability?", opts: ["Article 14","Article 17","Article 15","Article 18"], ans: 1 },
  { q: "The Preamble was amended in which year?", opts: ["1971","1976","1978","1984"], ans: 1 },
  { q: "Which writ is known as 'you may have the body'?", opts: ["Mandamus","Certiorari","Habeas Corpus","Quo Warranto"], ans: 2 },
  { q: "Fundamental Duties were added by which amendment?", opts: ["42nd","44th","46th","52nd"], ans: 0 },
  { q: "Article 32 gives the right to approach which court?", opts: ["High Court","District Court","Supreme Court","Lokpal"], ans: 2 },
  { q: "Which article provides for equal pay for equal work?", opts: ["Article 39(d)","Article 41","Article 42","Article 38"], ans: 0 },
];

const LEGAL_INSIGHTS = [
  { title: "Kesavananda Bharati Case (1973)", tag: "Landmark", desc: "Established the 'Basic Structure Doctrine' — Parliament cannot alter the fundamental framework of the Constitution." },
  { title: "Maneka Gandhi v. Union of India (1978)", tag: "Expanded Rights", desc: "Expanded Article 21 to include the right to live with human dignity. Due process of law must be fair, just, and reasonable." },
  { title: "Vishaka v. State of Rajasthan (1997)", tag: "Women's Rights", desc: "Laid down guidelines for prevention of sexual harassment at workplace, bridging the gap until legislation was enacted." },
  { title: "S.R. Bommai Case (1994)", tag: "Federalism", desc: "Curtailed misuse of Article 356 (President's Rule), emphasised federalism as part of the Basic Structure." },
];

// API Routes

// Get all constitution parts
router.get('/constitution-parts', (req, res) => {
  res.json(CONSTITUTION_PARTS);
});

// Get fundamental rights
router.get('/fundamental-rights', (req, res) => {
  res.json(FUNDAMENTAL_RIGHTS);
});

// Get fundamental duties
router.get('/duties', (req, res) => {
  res.json(DUTIES);
});

// Get quiz questions
router.get('/quiz', (req, res) => {
  res.json(QUIZ_QUESTIONS);
});

// Get legal insights
router.get('/legal-insights', (req, res) => {
  res.json(LEGAL_INSIGHTS);
});

// Get roles
router.get('/roles', (req, res) => {
  res.json(ROLES);
});

module.exports = router;