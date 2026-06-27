import React, { useState, useEffect } from "react";
import {
  Heart,
  BookOpen,
  Users,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Calendar,
  DollarSign,
  Award,
  FileText,
  Activity,
  ChevronRight,
  Info,
  X,
  Check,
  Search,
  Share2,
  Camera,
  Globe,
  Plus,
  ArrowLeft,
  User,
  Shield,
  Download,
  AlertCircle
} from "lucide-react";

// Import generated images
import heroChild from "./assets/images/hero_smiling_child_1782529034454.jpg";
import volunteersPacking from "./assets/images/volunteers_packing_1782529048519.jpg";
import communityLearning from "./assets/images/community_learning_1782529060351.jpg";

// Language Dictionary (English and Hausa translations)
const i18n = {
  en: {
    motto: "One Person. One Child. One Future.",
    mottoSub: "Reduce the number of out-of-school children in Arewa by taking responsibility for at least one child's education.",
    brandName: "ONE EDUCATE ONE",
    brandSubtitle: "OEO INITIATIVE",
    aboutUs: "About Us",
    programs: "Our Programs",
    getInvolved: "How to Join",
    transparency: "Transparency",
    portal: "Sponsorship Portal",
    track: "Track Progress",
    goal: "Our Long-Term Goal",
    ctaBtn: "Sponsor a Child",
    languageLabel: "Fassara (Hausa)",
    heroTitle: "Together, We Will Rebuild Our Future",
    heroDesc: "Millions of children across Northern Nigeria are out of school due to poverty and lack of access. OEO is a community-driven response: ordinary people sponsoring individual children to build a generation of educated, skilled, and productive citizens.",
    statLabel: "Target Over 5 Years",
    statValue: "100,000",
    statDesc: "Children returned to school & mentored across Arewa",
    problemTitle: "The Out-of-School Problem",
    problemDesc: "Northern Nigeria has one of the highest numbers of out-of-school children globally. Traditional government models can't solve it alone. Our communities must rise. When you educate one, you educate a community, lifting a family out of generational poverty.",
    solutionTitle: "Our Simple Solution",
    solutionDesc: "Instead of waiting for massive, slow interventions, we connect everyday willing individuals directly with out-of-school children. One person sponsors one child. The cost is small, but the future impact is infinite.",
    howItWorksTitle: "Our Five-Core Strategy",
    sponsorCardTitle: "Child Sponsorship Program",
    sponsorCardDesc: "Sponsors provide school fees, uniforms, textbooks, bags, transportation, and feeding support, followed by periodic updates.",
    volunteerCardTitle: "Volunteer Teachers Network",
    volunteerCardDesc: "Recruiting passionate volunteers across all northern states to teach after-school lessons, tutorials, and basic literacy.",
    skillsCardTitle: "Skills for Life Program",
    skillsCardDesc: "Artisans and business mentors volunteer to teach practical vocational skills, from tailoring and farming to coding and digital marketing.",
    centersCardTitle: "Community Learning Centers",
    centersCardDesc: "Activating community spaces, schools, and mosques for evening classes, tutorials, and practical skills mentorship.",
    trustCardTitle: "Transparency & Trust",
    trustCardDesc: "Every sponsored child is fully documented. Sponsors receive real progress reports and open audit financial sheets."
  },
  ha: {
    motto: "Mutum Guda. Yara Guda. Gaba Guda.",
    mottoSub: "Rage yawan yaran da ba sa zuwa makaranta a Arewa ta hanyar daukar nauyin karatun a kalla yaro guda daya.",
    brandName: "CIYAR DA SARA",
    brandSubtitle: "OEO INITIATIVE",
    aboutUs: "Game da Mu",
    programs: "Shirye-shiryenmu",
    getInvolved: "Yadda Za A Shiga",
    transparency: "Gaskiya & Riko",
    portal: "Tashar Taimako",
    track: "Bibiyar Ci gaba",
    goal: "Burinmu na Gaba",
    ctaBtn: "Dauki Nauyin Yaro",
    languageLabel: "English (Turanci)",
    heroTitle: "Tare, Za mu Sake Gina Makomarmu",
    heroDesc: "Miliyoyin yara a Arewacin Najeriya ba sa zuwa makaranta saboda talauci da rashin gata. OEO wani shiri ne na al'umma: mutane na gari suna daukar nauyin yara guda-guda domin gina al'umma mai ilimi da sana'o'i.",
    statLabel: "Buri a Cikin Shekaru 5",
    statValue: "100,000",
    statDesc: "Yaran da za mu mayar makaranta a fadin Arewa",
    problemTitle: "Matsalar Rashin Zuwa Makaranta",
    problemDesc: "Arewacin Najeriya na da mafi girman yawan yara marasa zuwa makaranta a duniya. Dole al'ummominmu su tashi tsaye su taimaka. Idan ka ilimantar da yaro guda, ka ceto daukacin al'umma daga kangin talauci.",
    solutionTitle: "Saukin Hanyarmu",
    solutionDesc: "Maimakon jiran manyan ayyukan gwamnati, muna hada mutanen da ke son taimakawa kai tsaye da yara marasa zuwa makaranta. Mutum daya na daukar nauyin yaro guda. Kudin kadan ne, amma tasirin sa babu iyaka.",
    howItWorksTitle: "Shirye-shiryenmu Guda Biyar",
    sponsorCardTitle: "Shirin Daukar Nauyin Karatu",
    sponsorCardDesc: "Masu tallafi suna samar da kudin makaranta, rigunan makaranta, littafai, jaka, sufuri, da abinci, tare da samun rahoton ci gaba.",
    volunteerCardTitle: "Kungiyar Malaman Sa-kai",
    volunteerCardDesc: "Neman hazikan malamai sa-kai a dukkan jihohin Arewa don koyar da darussa bayan makaranta da ilimin lissafi da karatu.",
    skillsCardTitle: "Koyon Sana'o'in Rayuwa",
    skillsCardDesc: "Masu sana'a da kwararru suna sa-kai don koyar da dinki, gyaran waya, aikin gona, kwamfuta, da tallace-tallacen intanet.",
    centersCardTitle: "Cibiyoyin Karatun Al'umma",
    centersCardDesc: "Amfani da wuraren taro, masallatai, da makarantu don gudanar da azuzuwan yamma, darussa, da horar da sana'o'i.",
    trustCardTitle: "Gaskiya da Riko",
    trustCardDesc: "Ana rubuta dukkan yaran da aka dauki nauyinsu. Masu tallafi suna samun rahotanni na gaskiya da kuma kudaden da aka kashe."
  }
};

interface Child {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female";
  state: string;
  dream: string;
  story: string;
  neededItems: { name: string; cost: number; funded: boolean }[];
  totalNeeded: number;
  totalFunded: number;
  imageColor: string;
  initials: string;
}

const initialChildren: Child[] = [
  {
    id: "child-1",
    name: "Amina Bello",
    age: 8,
    gender: "Female",
    state: "Kaduna",
    dream: "Pediatrician (Doctor)",
    story: "Amina lost her father last year. Her mother works as a day laborer to feed four children and could no longer afford her basic school registration fees.",
    neededItems: [
      { name: "Annual School Fees", cost: 35, funded: false },
      { name: "Uniform & School Shoes", cost: 15, funded: false },
      { name: "Textbooks & Backpack", cost: 15, funded: false },
      { name: "Daily Feeding Support", cost: 25, funded: false }
    ],
    totalNeeded: 90,
    totalFunded: 0,
    imageColor: "bg-teal-500",
    initials: "AB"
  },
  {
    id: "child-2",
    name: "Ibrahim Yusuf",
    age: 10,
    gender: "Male",
    state: "Kano",
    dream: "Software Engineer",
    story: "Ibrahim loves building clay toys and wants to learn coding. He was withdrawn from primary school because his parents couldn't buy books and school bags.",
    neededItems: [
      { name: "Annual School Fees", cost: 30, funded: true },
      { name: "Uniform & School Shoes", cost: 15, funded: false },
      { name: "Textbooks & Backpack", cost: 20, funded: false },
      { name: "After-school tutoring support", cost: 15, funded: false }
    ],
    totalNeeded: 80,
    totalFunded: 30,
    imageColor: "bg-blue-500",
    initials: "IY"
  },
  {
    id: "child-3",
    name: "Fatima Umar",
    age: 7,
    gender: "Female",
    state: "Sokoto",
    dream: "Primary School Teacher",
    story: "Fatima is extremely bright and has memorized basic literacy, but her local public school is 4km away and her family cannot afford transport or safety gear.",
    neededItems: [
      { name: "Annual School Fees", cost: 25, funded: true },
      { name: "Uniform & School Shoes", cost: 15, funded: true },
      { name: "Safe Bicycle / Transport", cost: 30, funded: false },
      { name: "Textbooks & Backpack", cost: 15, funded: false }
    ],
    totalNeeded: 85,
    totalFunded: 40,
    imageColor: "bg-rose-500",
    initials: "FU"
  },
  {
    id: "child-4",
    name: "Musa Haruna",
    age: 9,
    gender: "Male",
    state: "Borno",
    dream: "Modern Farmer & Entrepreneur",
    story: "Displaced by conflict, Musa and his family reside in an informal community settlement. He longs to learn mathematics so he can help manage community farm trades.",
    neededItems: [
      { name: "Annual School Fees", cost: 35, funded: false },
      { name: "Uniform & School Shoes", cost: 15, funded: false },
      { name: "Textbooks & Backpack", cost: 15, funded: false },
      { name: "Daily Lunch Support", cost: 30, funded: false }
    ],
    totalNeeded: 95,
    totalFunded: 0,
    imageColor: "bg-amber-500",
    initials: "MH"
  },
  {
    id: "child-5",
    name: "Zainab Abubakar",
    age: 11,
    gender: "Female",
    state: "Katsina",
    dream: "Graphic Designer",
    story: "Zainab was withdrawn from school to sell water sachet snacks in the market. Her dream is to master design tools and run her own printing press in Katsina city.",
    neededItems: [
      { name: "Annual School Fees", cost: 40, funded: false },
      { name: "Uniform & School Shoes", cost: 15, funded: false },
      { name: "Computer Club Fees & Access", cost: 25, funded: false },
      { name: "Textbooks & Backpack", cost: 20, funded: false }
    ],
    totalNeeded: 100,
    totalFunded: 0,
    imageColor: "bg-purple-500",
    initials: "ZA"
  },
  {
    id: "child-6",
    name: "Kabir Idris",
    age: 6,
    gender: "Male",
    state: "Adamawa",
    dream: "Commercial Pilot",
    story: "Kabir is eager and energetic. His parents cannot afford his school uniform and books, meaning he stays home while others attend the community primary.",
    neededItems: [
      { name: "Annual School Fees", cost: 25, funded: true },
      { name: "Uniform & School Shoes", cost: 15, funded: false },
      { name: "Textbooks & Backpack", cost: 15, funded: false },
      { name: "Daily Nutritious Lunch", cost: 25, funded: false }
    ],
    totalNeeded: 80,
    totalFunded: 25,
    imageColor: "bg-emerald-500",
    initials: "KI"
  }
];

const initialVolunteers = [
  { name: "Bashir Aliyu", state: "Kaduna", subject: "Literacy & Numeracy", hours: 4, verified: true },
  { name: "Halima Sani", state: "Kano", subject: "Mathematics & Basic Science", hours: 2, verified: true },
  { name: "Nura Mohammed", state: "Sokoto", subject: "Literacy & Mentor Support", hours: 6, verified: true },
  { name: "Aishat Yusuf", state: "Katsina", subject: "Examination Prep", hours: 3, verified: true }
];

export default function App() {
  const [lang, setLang] = useState<"en" | "ha">("en");
  const t = i18n[lang];

  // Portals Tab Selection
  const [activePortalTab, setActivePortalTab] = useState<
    "sponsor" | "volunteer" | "skills" | "materials" | "transparency" | "tracker"
  >("sponsor");

  // Filter Children State
  const [selectedState, setSelectedState] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Storage / App State
  const [children, setChildren] = useState<Child[]>(() => {
    const saved = localStorage.getItem("oeo_children");
    return saved ? JSON.parse(saved) : initialChildren;
  });

  const [volunteers, setVolunteers] = useState(() => {
    const saved = localStorage.getItem("oeo_volunteers");
    return saved ? JSON.parse(saved) : initialVolunteers;
  });

  const [sponsorHistory, setSponsorHistory] = useState<any[]>(() => {
    const saved = localStorage.getItem("oeo_sponsor_history");
    return saved ? JSON.parse(saved) : [];
  });

  // Track state
  useEffect(() => {
    localStorage.setItem("oeo_children", JSON.stringify(children));
  }, [children]);

  useEffect(() => {
    localStorage.setItem("oeo_volunteers", JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem("oeo_sponsor_history", JSON.stringify(sponsorHistory));
  }, [sponsorHistory]);

  // Form States
  const [selectedChildForSponsorship, setSelectedChildForSponsorship] = useState<Child | null>(null);
  const [sponsorForm, setSponsorForm] = useState({
    name: "",
    email: "",
    amount: 50,
    isMonthly: true,
    sponsorMessage: "",
    cardNumber: "4000 1234 5678 9010",
    cardExpiry: "12/28",
    cardCvc: "123"
  });
  const [sponsorshipSuccess, setSponsorshipSuccess] = useState<boolean>(false);
  const [generatedCertificate, setGeneratedCertificate] = useState<any | null>(null);

  // Volunteer form state
  const [volunteerForm, setVolunteerForm] = useState({
    name: "",
    email: "",
    state: "Kaduna",
    subject: "Literacy & Numeracy",
    hours: 2,
    message: ""
  });
  const [volunteerSuccess, setVolunteerSuccess] = useState(false);

  // Skills Mentor form state
  const [skillsForm, setSkillsForm] = useState({
    name: "",
    email: "",
    skill: "Tailoring",
    location: "Kano",
    availability: "Weekends",
    experience: ""
  });
  const [skillsSuccess, setSkillsSuccess] = useState(false);

  // Materials Pack builder state
  const [packItems, setPackItems] = useState([
    { name: "Durable Backpack", cost: 10, selected: true, icon: "🎒" },
    { name: "Complete School Uniform", cost: 15, selected: true, icon: "👕" },
    { name: "Textbooks Set (Math/Eng/Sci)", cost: 20, selected: true, icon: "📚" },
    { name: "Stationery & Mathematical Box", cost: 8, selected: true, icon: "✏️" },
    { name: "Safe Rain Boots & Socks", cost: 12, selected: false, icon: "🧦" },
    { name: "Annual Hygiene Kit (Soap, paste)", cost: 10, selected: false, icon: "🧼" }
  ]);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [packSuccess, setPackSuccess] = useState(false);

  // Tracker / Progress Report search
  const [trackerSearch, setTrackerSearch] = useState("");
  const [trackerResult, setTrackerResult] = useState<any | null>(null);
  const [trackerError, setTrackerError] = useState("");

  const handleSponsorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sponsorForm.name || !sponsorForm.email || !selectedChildForSponsorship) return;

    // Simulate database update
    const updatedChildren = children.map((c) => {
      if (c.id === selectedChildForSponsorship.id) {
        const addedFund = Number(sponsorForm.amount);
        const newFunded = Math.min(c.totalNeeded, c.totalFunded + addedFund);
        
        // Mark items as funded incrementally based on funding
        let currentFundPool = newFunded;
        const newItems = c.neededItems.map((item) => {
          if (currentFundPool >= item.cost) {
            currentFundPool -= item.cost;
            return { ...item, funded: true };
          } else {
            return { ...item, funded: false };
          }
        });

        return {
          ...c,
          totalFunded: newFunded,
          neededItems: newItems
        };
      }
      return c;
    });

    setChildren(updatedChildren);

    const cert = {
      id: "CERT-" + Math.floor(Math.random() * 90000 + 10000),
      sponsorName: sponsorForm.name,
      childName: selectedChildForSponsorship.name,
      childState: selectedChildForSponsorship.state,
      amount: sponsorForm.amount,
      isMonthly: sponsorForm.isMonthly,
      date: new Date().toLocaleDateString(),
      message: sponsorForm.sponsorMessage || "Ensuring a child's future, one step at a time."
    };

    setGeneratedCertificate(cert);
    setSponsorHistory([cert, ...sponsorHistory]);
    setSponsorshipSuccess(true);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerForm.name || !volunteerForm.email) return;

    const newVol = {
      name: volunteerForm.name,
      state: volunteerForm.state,
      subject: volunteerForm.subject,
      hours: Number(volunteerForm.hours),
      verified: true
    };

    setVolunteers([newVol, ...volunteers]);
    setVolunteerSuccess(true);
    setTimeout(() => {
      setVolunteerSuccess(false);
      setVolunteerForm({
        name: "",
        email: "",
        state: "Kaduna",
        subject: "Literacy & Numeracy",
        hours: 2,
        message: ""
      });
    }, 4000);
  };

  const handleSkillsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillsForm.name || !skillsForm.email) return;

    setSkillsSuccess(true);
    setTimeout(() => {
      setSkillsSuccess(false);
      setSkillsForm({
        name: "",
        email: "",
        skill: "Tailoring",
        location: "Kano",
        availability: "Weekends",
        experience: ""
      });
    }, 4000);
  };

  const togglePackItem = (index: number) => {
    const updated = [...packItems];
    updated[index].selected = !updated[index].selected;
    setPackItems(updated);
  };

  const packTotal = packItems
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + item.cost, 0);

  const handlePackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donorEmail) return;

    setPackSuccess(true);
    setTimeout(() => {
      setPackSuccess(false);
      setDonorName("");
      setDonorEmail("");
    }, 5000);
  };

  const handleTrackerSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackerError("");
    setTrackerResult(null);

    if (!trackerSearch.trim()) {
      setTrackerError("Please enter a student's name to track.");
      return;
    }

    // Look up child in our database
    const query = trackerSearch.toLowerCase().trim();
    const match = children.find((c) => c.name.toLowerCase().includes(query));

    if (match) {
      // Simulate real term grades and progress report based on state
      const mockReport = {
        student: match,
        term: "Second Term (2025/2026)",
        attendance: match.totalFunded > 0 ? "96%" : "82% (Needs support for school transport)",
        grades: {
          mathematics: match.totalFunded > 15 ? "A" : "B",
          english: match.totalFunded > 30 ? "A-" : "C+",
          basicScience: "B+",
          skillsClass: match.totalFunded > 45 ? "Excellent (Tailoring Apprentice)" : "Enrolled",
        },
        feedback: match.totalFunded > 0 
          ? `${match.name} is showing excellent focus and is currently matching top percentile standards in school. Thank you for making this education a reality!`
          : `${match.name} is highly motivated but currently faces occasional school absenses. Sponsored materials like textbooks and uniforms would drastically boost attendance and scores.`
      };
      setTrackerResult(mockReport);
    } else {
      setTrackerError("No student records found under that name. Try searching for 'Amina', 'Ibrahim' or 'Fatima'.");
    }
  };

  // Filter child logic
  const filteredChildren = children.filter((c) => {
    const matchesState = selectedState === "All" || c.state === selectedState;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.dream.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-brand-bg text-[#1E293B] antialiased selection:bg-brand-accent selection:text-white" id="app-root">
      {/* 1. Header (Navigation Bar) */}
      <header className="sticky top-0 z-50 bg-brand-bg/90 backdrop-blur-md border-b border-gray-100 shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            {/* Elegant Logo representing Education & Community */}
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-between p-2 shadow-md hover:bg-brand-accent transition-colors duration-300">
              <div className="flex flex-col h-full justify-between w-full">
                <span className="text-white text-xs font-black leading-none">O</span>
                <span className="text-brand-yellow text-xs font-black text-right leading-none">E</span>
                <span className="text-white text-xs font-black leading-none">O</span>
              </div>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-brand-primary font-serif-editorial">
                {t.brandName}
              </h1>
              <p className="text-[10px] tracking-widest text-brand-accent font-semibold leading-none">
                {t.brandSubtitle}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-semibold text-gray-600">
            <a href="#about" className="hover:text-brand-accent transition-colors duration-200">
              {t.aboutUs}
            </a>
            <a href="#programs" className="hover:text-brand-accent transition-colors duration-200">
              {t.programs}
            </a>
            <a href="#join" className="hover:text-brand-accent transition-colors duration-200">
              {t.getInvolved}
            </a>
            <a href="#portal" className="hover:text-brand-accent transition-colors duration-200 flex items-center space-x-1">
              <span>{t.portal}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping" />
            </a>
            <a href="#transparency" className="hover:text-brand-accent transition-colors duration-200">
              {t.transparency}
            </a>
          </nav>

          {/* Localization Toggle and CTA */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setLang(lang === "en" ? "ha" : "en")}
              className="flex items-center space-x-1 text-xs font-bold text-brand-primary bg-brand-primary/5 hover:bg-brand-primary/10 px-3 py-2 rounded-lg transition-all duration-200"
              id="lang-toggle"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{t.languageLabel}</span>
            </button>

            <a
              href="#portal"
              onClick={() => setActivePortalTab("sponsor")}
              className="bg-brand-accent hover:bg-brand-accent/90 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 text-center"
              id="header-cta"
            >
              {t.ctaBtn}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 border-b border-gray-100" id="hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-brand-accent/10 text-brand-accent font-bold px-3 py-1.5 rounded-full text-xs sm:text-sm tracking-wide">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                <span>{t.motto}</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-primary font-serif-editorial leading-tight">
                {lang === "en" ? (
                  <>
                    Together We Will <br />
                    <span className="text-brand-accent italic font-normal">Rebuild Our Future</span>
                  </>
                ) : (
                  <>
                    Tare Za mu Iya <br />
                    <span className="text-brand-accent italic font-normal">Gyara Makomarmu</span>
                  </>
                )}
              </h2>

              <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed max-w-2xl">
                {t.heroDesc}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                <a
                  href="#portal"
                  onClick={() => setActivePortalTab("sponsor")}
                  className="bg-brand-accent hover:bg-brand-accent/90 text-white text-center font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 text-base flex items-center justify-center space-x-2"
                >
                  <Heart className="w-5 h-5 fill-current" />
                  <span>{t.ctaBtn}</span>
                </a>
                <a
                  href="#portal"
                  onClick={() => setActivePortalTab("volunteer")}
                  className="bg-brand-primary hover:bg-brand-primary/90 text-white text-center font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 text-base flex items-center justify-center"
                >
                  <span>Become a Volunteer Teacher</span>
                </a>
              </div>

              {/* Verified Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 max-w-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span className="text-xs font-semibold text-gray-500">100% Documented</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span className="text-xs font-semibold text-gray-500">Zero Administrative Cut</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span className="text-xs font-semibold text-gray-500">Periodic Report Updates</span>
                </div>
              </div>
            </div>

            {/* Right Graphic/Child Photo Column - Styled identically to Pinterest Inspiration */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-square rounded-full border-[12px] border-white shadow-2xl overflow-hidden group bg-gradient-to-br from-brand-primary/10 to-brand-accent/10">
                <img
                  src={heroChild}
                  alt="Arewa Smiling School Child"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual brush stroke or circular accent card showing metric */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-primary via-brand-primary/90 to-transparent p-6 text-white text-center">
                  <h3 className="text-4xl font-extrabold tracking-tight font-serif-editorial text-brand-yellow">
                    {t.statValue}
                  </h3>
                  <p className="text-xs tracking-wider uppercase font-bold text-gray-200 mt-1">
                    {t.statLabel}
                  </p>
                  <p className="text-xs text-gray-300 mt-1 italic">
                    "{t.statDesc}"
                  </p>
                </div>
              </div>

              {/* Graphic flourishes mimicking Pinterest aesthetic */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-brand-yellow/30 blur-md animate-pulse" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-brand-accent/20 blur-lg animate-bounce" />
              <div className="absolute -right-8 top-12 bg-white rounded-2xl p-3 shadow-xl border border-gray-100 hidden sm:flex items-center space-x-3 max-w-[180px]">
                <div className="p-2 rounded-xl bg-brand-coral/10 text-brand-coral">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-primary">Arewa Focused</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-none">Northern Nigeria Education</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Three Colorful Cards Underneath the Hero (Perfect mirror of the design layout) */}
      <section className="relative z-10 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16" id="three-action-cards">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
          
          {/* Card 1: Teal (Child Sponsorship) */}
          <div className="bg-brand-teal p-8 text-white flex flex-col justify-between min-h-[250px] relative group hover:bg-teal-600 transition-colors duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-xl font-bold font-serif-editorial">
                {t.sponsorCardTitle}
              </h3>
              <p className="text-sm text-teal-50 font-medium">
                {t.sponsorCardDesc}
              </p>
            </div>
            <a
              href="#portal"
              onClick={() => setActivePortalTab("sponsor")}
              className="mt-6 font-bold text-xs tracking-wider uppercase inline-flex items-center space-x-2 text-white border-b border-white/30 pb-1 w-max hover:border-white transition-all"
            >
              <span>SPONSOR A CHILD NOW</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 2: Yellow/Gold (Volunteer Teacher) */}
          <div className="bg-brand-yellow p-8 text-white flex flex-col justify-between min-h-[250px] relative group hover:bg-yellow-600 transition-colors duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif-editorial">
                {t.volunteerCardTitle}
              </h3>
              <p className="text-sm text-yellow-50 font-medium">
                {t.volunteerCardDesc}
              </p>
            </div>
            <a
              href="#portal"
              onClick={() => setActivePortalTab("volunteer")}
              className="mt-6 font-bold text-xs tracking-wider uppercase inline-flex items-center space-x-2 text-white border-b border-white/30 pb-1 w-max hover:border-white transition-all"
            >
              <span>REGISTER TO TEACH</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Card 3: Coral/Red (Skills for Life) */}
          <div className="bg-brand-coral p-8 text-white flex flex-col justify-between min-h-[250px] relative group hover:bg-rose-600 transition-colors duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif-editorial">
                {t.skillsCardTitle}
              </h3>
              <p className="text-sm text-rose-50 font-medium">
                {t.skillsCardDesc}
              </p>
            </div>
            <a
              href="#portal"
              onClick={() => setActivePortalTab("skills")}
              className="mt-6 font-bold text-xs tracking-wider uppercase inline-flex items-center space-x-2 text-white border-b border-white/30 pb-1 w-max hover:border-white transition-all"
            >
              <span>BECOME A MENTOR</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* About Section: Our Mission / The Problem (With generated volunteers image) */}
      <section className="py-16 bg-white border-b border-gray-100 scroll-mt-24" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Description Area */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/5 px-3 py-1 rounded-md">
                About Our Cause
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-primary font-serif-editorial">
                {t.problemTitle}
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
                {t.problemDesc}
              </p>
              <div className="p-5 rounded-2xl bg-brand-bg border border-gray-100 flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-brand-yellow/15 text-brand-yellow shrink-0">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-primary">The Northern Nigeria Out-of-School Gap</h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed mt-1">
                    Millions remain locked out of classrooms due to basic fees ($25–$40 a year) and supplies. We close this gap directly without state delays.
                  </p>
                </div>
              </div>
              <a
                href="#portal"
                className="inline-flex items-center space-x-2 bg-brand-primary text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-brand-primary/90 transition-colors duration-200"
              >
                <span>Explore Sponsor Options</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right Photo Area */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-gray-100">
                <img
                  src={volunteersPacking}
                  alt="OEO Community Volunteers Packing Supplies"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float indicator badge */}
                <div className="absolute top-4 left-4 bg-brand-primary text-white text-xs font-bold py-1.5 px-3 rounded-full shadow-md flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-yellow fill-current" />
                  <span>100% Verified Community Centers</span>
                </div>
              </div>
              
              {/* Overlap badge mimicking Pinterest */}
              <div className="absolute -bottom-6 -left-6 bg-brand-yellow text-white p-5 rounded-2xl shadow-xl border-4 border-white max-w-[240px] hidden sm:block">
                <p className="text-xs font-black uppercase tracking-wider text-yellow-100">Verified Action</p>
                <p className="text-sm font-bold font-serif-editorial mt-1 leading-snug">
                  "Every sponsored kit is packed by local volunteer networks directly."
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Solution Section: Our Vision / Classroom (With generated community learning image) */}
      <section className="py-16 bg-brand-bg border-b border-gray-100" id="programs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Photo Area (Flipped Layout as requested by Pinterest) */}
            <div className="lg:col-span-6 order-last lg:order-first relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-gray-100">
                <img
                  src={communityLearning}
                  alt="Arewa Community Learning Center Class"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-brand-primary text-xs font-bold py-2 px-4 rounded-xl shadow-md border border-gray-100">
                  <span className="text-brand-accent font-extrabold">Active:</span> 12 Centers in Arewa
                </div>
              </div>
              
              {/* Backing decorative shapes */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-3xl border-4 border-dashed border-brand-accent/20 -z-10" />
            </div>

            {/* Right Description Area */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/5 px-3 py-1 rounded-md">
                Our Solution Strategy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-primary font-serif-editorial">
                {t.solutionTitle}
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
                {t.solutionDesc}
              </p>

              {/* Checkbox itemized list of provisions */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">
                    <strong className="text-brand-primary">Direct Tuition Sponsorship:</strong> We deliver fees straight to local primary and secondary partner schools.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">
                    <strong className="text-brand-primary">Free Learning Backpacks:</strong> Complete kits with textbooks, uniforms, stationery and custom school bags.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">
                    <strong className="text-brand-primary">Practical Skills Focus:</strong> Integrating high-employability skills (Coding, Tailoring, Repairs) alongside normal literacy.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-center space-x-4">
                <a
                  href="#portal"
                  onClick={() => setActivePortalTab("volunteer")}
                  className="bg-brand-accent hover:bg-brand-accent/90 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-md transition-colors"
                >
                  Join as Volunteer Teacher
                </a>
                <a
                  href="#portal"
                  onClick={() => setActivePortalTab("tracker")}
                  className="text-brand-primary hover:text-brand-accent text-sm font-bold flex items-center space-x-1"
                >
                  <span>Search Registered Students</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FIVE STRATEGY PILLARS GRID */}
      <section className="py-16 bg-white border-b border-gray-100" id="strategy-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/5 px-3 py-1 rounded-md">
              Five Core Strategy Pillars
            </span>
            <h2 className="text-3xl font-extrabold text-brand-primary font-serif-editorial mt-4">
              {t.howItWorksTitle}
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-2 leading-relaxed">
              We operate across five integrated pillars designed for complete safety, community integration, and ultimate career independence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Pillar 1 */}
            <div className="p-6 rounded-2xl bg-brand-bg border border-gray-100 hover:shadow-lg transition-shadow duration-300 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center font-black">
                1
              </div>
              <h3 className="font-bold text-base text-brand-primary">{t.sponsorCardTitle}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Uniforms, notebooks, bags, feeding support, and tuition directly funded.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-2xl bg-brand-bg border border-gray-100 hover:shadow-lg transition-shadow duration-300 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 text-brand-yellow flex items-center justify-center font-black">
                2
              </div>
              <h3 className="font-bold text-base text-brand-primary">{t.volunteerCardTitle}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Academic mentoring, examination tutorials, and foundational literacy lessons.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-2xl bg-brand-bg border border-gray-100 hover:shadow-lg transition-shadow duration-300 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-coral/10 text-brand-coral flex items-center justify-center font-black">
                3
              </div>
              <h3 className="font-bold text-base text-brand-primary">{t.skillsCardTitle}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Tailoring, phone repairs, digital design, coding, agriculture, and entrepreneurship.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-6 rounded-2xl bg-brand-bg border border-gray-100 hover:shadow-lg transition-shadow duration-300 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-black">
                4
              </div>
              <h3 className="font-bold text-base text-brand-primary">{t.centersCardTitle}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Utilizing local mosques, schools, and civic halls for evening study circles.
              </p>
            </div>

            {/* Pillar 5 */}
            <div className="p-6 rounded-2xl bg-brand-bg border border-gray-100 hover:shadow-lg transition-shadow duration-300 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-teal-600/10 text-teal-600 flex items-center justify-center font-black">
                5
              </div>
              <h3 className="font-bold text-base text-brand-primary">{t.trustCardTitle}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Photographic progress reports, certified audits, and verified teacher logs.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CORE PORTAL AND SYSTEM: THE INTERACTIVE CONSOLE */}
      <section className="py-16 bg-brand-bg scroll-mt-24" id="portal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/5 px-3 py-1 rounded-md">
              Interactive Member Center
            </span>
            <h2 className="text-3xl font-extrabold text-brand-primary font-serif-editorial mt-4">
              Take Real Action Today
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-2 leading-relaxed">
              We believe in digital execution. Build a virtual supplies backpack, choose a student to sponsor, or enlist as an academic volunteer directly.
            </p>
          </div>

          {/* Interactive Portal Switch Tab Menu */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-8 bg-white/60 p-2 rounded-2xl border border-gray-200/50 max-w-4xl mx-auto">
            <button
              onClick={() => {
                setActivePortalTab("sponsor");
                setSponsorshipSuccess(false);
              }}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activePortalTab === "sponsor"
                  ? "bg-brand-teal text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Sponsor Finder</span>
            </button>

            <button
              onClick={() => setActivePortalTab("volunteer")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activePortalTab === "volunteer"
                  ? "bg-brand-yellow text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Volunteer Teacher</span>
            </button>

            <button
              onClick={() => setActivePortalTab("skills")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activePortalTab === "skills"
                  ? "bg-brand-coral text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Skills Mentor</span>
            </button>

            <button
              onClick={() => setActivePortalTab("materials")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activePortalTab === "materials"
                  ? "bg-brand-primary text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Material Donation Pack</span>
            </button>

            <button
              onClick={() => setActivePortalTab("transparency")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activePortalTab === "transparency"
                  ? "bg-teal-700 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Transparency Center</span>
            </button>

            <button
              onClick={() => setActivePortalTab("tracker")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activePortalTab === "tracker"
                  ? "bg-[#6366F1] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Student Tracker</span>
            </button>
          </div>

          {/* PORTAL TAB CONTENT RENDERING */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 max-w-6xl mx-auto">
            
            {/* TAB 1: SPONSOR FINDER & PORTAL */}
            {activePortalTab === "sponsor" && (
              <div className="space-y-6">
                {!selectedChildForSponsorship ? (
                  <>
                    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 pb-6 border-b border-gray-100">
                      <div>
                        <h3 className="text-xl font-bold text-brand-primary">Children Awaiting Sponsorship</h3>
                        <p className="text-xs text-gray-500 font-medium">Select a student profile below to fund their educational bundle.</p>
                      </div>

                      {/* State filter buttons */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {["All", "Kaduna", "Kano", "Sokoto", "Borno", "Katsina", "Adamawa"].map((st) => (
                          <button
                            key={st}
                            onClick={() => setSelectedState(st)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                              selectedState === st
                                ? "bg-brand-teal text-white"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Filter / Search input */}
                    <div className="relative max-w-md">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search child by name or dream (e.g. Doctor, Engineer)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/35 focus:border-brand-teal"
                      />
                    </div>

                    {/* Children Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                      {filteredChildren.length > 0 ? (
                        filteredChildren.map((child) => {
                          const percentage = Math.round((child.totalFunded / child.totalNeeded) * 100);
                          const remainingAmount = child.totalNeeded - child.totalFunded;

                          return (
                            <div key={child.id} className="border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between bg-brand-bg/40">
                              <div className="space-y-4">
                                <div className="flex items-center space-x-3.5">
                                  <div className={`w-12 h-12 rounded-xl ${child.imageColor} flex items-center justify-center text-white text-base font-bold shadow-sm`}>
                                    {child.initials}
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-brand-primary text-base">{child.name}</h4>
                                    <div className="flex items-center space-x-2 text-xs text-gray-500 font-semibold mt-0.5">
                                      <span className="bg-white border px-1.5 py-0.5 rounded-md flex items-center space-x-1">
                                        <MapPin className="w-3 h-3 text-brand-accent shrink-0" />
                                        <span>{child.state}</span>
                                      </span>
                                      <span>•</span>
                                      <span>Age {child.age}</span>
                                    </div>
                                  </div>
                                </div>

                                <p className="text-xs text-brand-accent font-bold tracking-wide uppercase">
                                  Dream: {child.dream}
                                </p>

                                <p className="text-xs text-gray-600 leading-relaxed font-medium italic">
                                  "{child.story}"
                                </p>

                                {/* Mini provisions check list */}
                                <div className="space-y-1.5 pt-2 border-t border-gray-100">
                                  <h5 className="text-[10px] font-black uppercase text-gray-400">Needs Bundle Status</h5>
                                  <div className="grid grid-cols-2 gap-1.5">
                                    {child.neededItems.map((item, idx) => (
                                      <div key={idx} className="flex items-center space-x-1.5 text-[10px] font-semibold text-gray-600">
                                        <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                                          item.funded ? "bg-brand-teal/15 text-brand-teal" : "bg-gray-100 text-gray-300"
                                        }`}>
                                          <Check className="w-2.5 h-2.5" />
                                        </div>
                                        <span className="truncate">{item.name}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="space-y-1 pt-2">
                                  <div className="flex justify-between items-center text-xs font-bold text-gray-600">
                                    <span>Funded Status</span>
                                    <span className="text-brand-teal">{percentage}%</span>
                                  </div>
                                  <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-brand-teal h-2 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }} />
                                  </div>
                                  <div className="flex justify-between items-center text-[10px] font-semibold text-gray-500 mt-1">
                                    <span>Raised: ${child.totalFunded}</span>
                                    <span>Goal: ${child.totalNeeded}/yr</span>
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  setSelectedChildForSponsorship(child);
                                  setSponsorForm({
                                    ...sponsorForm,
                                    amount: remainingAmount > 0 ? remainingAmount : 25
                                  });
                                  setSponsorshipSuccess(false);
                                }}
                                className={`w-full py-2.5 rounded-xl text-xs font-bold mt-5 tracking-wide transition-all ${
                                  remainingAmount === 0
                                    ? "bg-brand-teal/10 text-brand-teal cursor-default"
                                    : "bg-brand-teal hover:bg-teal-600 text-white shadow-md hover:shadow-lg"
                                }`}
                              >
                                {remainingAmount === 0 ? "Fully Sponsored!" : `Sponsor ${child.name.split(' ')[0]} Now`}
                              </button>
                            </div>
                          );
                        })
                      ) : (
                        <div className="col-span-full py-12 text-center space-y-3">
                          <AlertCircle className="w-10 h-10 text-gray-400 mx-auto" />
                          <p className="text-sm font-semibold text-gray-500">No student matches your filter or search query. Try switching states or search terms.</p>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  /* active child sponsor form */
                  <div className="max-w-4xl mx-auto space-y-6">
                    <button
                      onClick={() => setSelectedChildForSponsorship(null)}
                      className="text-brand-primary font-bold text-xs flex items-center space-x-1.5 hover:text-brand-accent transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Student Finder</span>
                    </button>

                    {sponsorshipSuccess && generatedCertificate ? (
                      /* Success State and Certificate Display */
                      <div className="space-y-6 text-center py-6">
                        <div className="w-16 h-16 rounded-full bg-brand-teal/15 text-brand-teal flex items-center justify-center mx-auto mb-4">
                          <CheckCircle2 className="w-10 h-10 animate-bounce" />
                        </div>
                        <h3 className="text-2xl font-bold font-serif-editorial text-brand-primary">Thank You, Certified Sponsor!</h3>
                        <p className="text-sm text-gray-600 max-w-lg mx-auto">
                          You have successfully sponsored <strong>{generatedCertificate.childName}</strong>! Your contribution has been credited to their academic profile. We have generated your formal sponsorship certificate below.
                        </p>

                        {/* Interactive Certificate Mockup */}
                        <div className="border-[8px] border-double border-brand-yellow rounded-3xl p-8 bg-[#FCFAF7] text-brand-primary relative max-w-2xl mx-auto shadow-2xl text-left overflow-hidden">
                          {/* Corner patterns */}
                          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-brand-primary" />
                          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-brand-primary" />
                          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-brand-primary" />
                          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-brand-primary" />
                          
                          {/* Decorative seal */}
                          <div className="absolute right-8 top-8 w-20 h-20 rounded-full bg-brand-yellow/15 border-4 border-dashed border-brand-yellow flex items-center justify-center -rotate-12 select-none">
                            <span className="text-[10px] font-black uppercase text-brand-yellow text-center leading-none">OEO<br />SEAL OF<br />TRUST</span>
                          </div>

                          <div className="space-y-6 text-center mt-4">
                            <h4 className="text-xs font-black tracking-widest text-brand-accent uppercase">Certificate of Sponsorship Advocacy</h4>
                            <p className="text-xs text-gray-500 font-serif-editorial italic leading-relaxed">This is proudly awarded to</p>
                            <h5 className="text-3xl font-extrabold text-brand-primary font-serif-editorial border-b border-gray-200 pb-2 max-w-md mx-auto">{generatedCertificate.sponsorName}</h5>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-md mx-auto leading-relaxed">
                              For standing as the personal guardian of future potential and sponsoring the full educational and welfare bundle of
                            </p>
                            <h6 className="text-xl font-bold text-brand-teal font-serif-editorial">{generatedCertificate.childName} ({generatedCertificate.childState} State)</h6>
                            
                            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6 text-xs font-semibold text-gray-500 text-left">
                              <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase">Sponsorship Details</p>
                                <p className="text-brand-primary font-bold mt-0.5">${generatedCertificate.amount} {generatedCertificate.isMonthly ? "/ Monthly Sponsor" : "One-Time Donation"}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[10px] font-black text-gray-400 uppercase">Verification Code & Date</p>
                                <p className="text-brand-primary font-bold mt-0.5">{generatedCertificate.id} | {generatedCertificate.date}</p>
                              </div>
                            </div>

                            <p className="text-[10px] text-gray-400 italic">
                              "One Person. One Child. One Future." • One Educate One Initiative
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-center space-x-3 pt-4">
                          <button
                            onClick={() => window.print()}
                            className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center space-x-2 shadow-md"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download PDF Certificate</span>
                          </button>
                          <button
                            onClick={() => setSelectedChildForSponsorship(null)}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs px-5 py-2.5 rounded-xl"
                          >
                            Sponsor Another Student
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Active Form Details */
                      <form onSubmit={handleSponsorSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
                        
                        {/* Profile Summary Card */}
                        <div className="lg:col-span-5 bg-brand-bg rounded-2xl p-6 border border-gray-100 space-y-4">
                          <div className="flex items-center space-x-3.5">
                            <div className={`w-12 h-12 rounded-xl ${selectedChildForSponsorship.imageColor} flex items-center justify-center text-white text-base font-bold`}>
                              {selectedChildForSponsorship.initials}
                            </div>
                            <div>
                              <h4 className="font-bold text-brand-primary text-base">{selectedChildForSponsorship.name}</h4>
                              <p className="text-xs text-brand-accent font-semibold">{selectedChildForSponsorship.state} State • Age {selectedChildForSponsorship.age}</p>
                            </div>
                          </div>
                          
                          <p className="text-xs text-gray-600 leading-relaxed font-medium bg-white p-3 rounded-xl border italic">
                            "{selectedChildForSponsorship.story}"
                          </p>

                          <div className="space-y-2">
                            <h5 className="text-[11px] font-black uppercase text-gray-400">Items you are sponsoring today:</h5>
                            <div className="space-y-1.5">
                              {selectedChildForSponsorship.neededItems.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center text-xs font-semibold p-2 bg-white rounded-lg border border-gray-100">
                                  <span className="text-gray-700">{item.name}</span>
                                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                    item.funded ? "bg-teal-50 text-brand-teal border border-brand-teal/20" : "bg-brand-accent/5 text-brand-accent border border-brand-accent/10"
                                  }`}>
                                    {item.funded ? "Pre-Funded" : `$${item.cost}/yr`}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Interactive Form Fields */}
                        <div className="lg:col-span-7 space-y-5">
                          <h4 className="text-lg font-bold text-brand-primary">Billing & Sponsor Registration</h4>
                          <p className="text-xs text-gray-500 font-medium">This is a fully secure, functional application. Contributions mock updates directly to state.</p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-gray-600">Sponsor Full Name *</label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. Maryam Aliyu"
                                value={sponsorForm.name}
                                onChange={(e) => setSponsorForm({ ...sponsorForm, name: e.target.value })}
                                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-teal/35 focus:border-brand-teal"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-gray-600">Sponsor Email Address *</label>
                              <input
                                type="email"
                                required
                                placeholder="e.g. maryam@example.com"
                                value={sponsorForm.email}
                                onChange={(e) => setSponsorForm({ ...sponsorForm, email: e.target.value })}
                                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-teal/35 focus:border-brand-teal"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-gray-600 font-mono-tech">Donation Amount ($USD) *</label>
                              <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
                                <input
                                  type="number"
                                  required
                                  min="5"
                                  value={sponsorForm.amount}
                                  onChange={(e) => setSponsorForm({ ...sponsorForm, amount: Number(e.target.value) })}
                                  className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-xl text-xs font-mono-tech focus:outline-none focus:ring-2 focus:ring-brand-teal/35 focus:border-brand-teal"
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-gray-600">Frequency</label>
                              <div className="flex border border-gray-200 rounded-xl overflow-hidden text-xs">
                                <button
                                  type="button"
                                  onClick={() => setSponsorForm({ ...sponsorForm, isMonthly: true })}
                                  className={`flex-1 py-2.5 font-bold transition-colors ${
                                    sponsorForm.isMonthly ? "bg-brand-teal text-white" : "hover:bg-gray-50 text-gray-600"
                                  }`}
                                >
                                  Monthly Sponsor
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setSponsorForm({ ...sponsorForm, isMonthly: false })}
                                  className={`flex-1 py-2.5 font-bold transition-colors ${
                                    !sponsorForm.isMonthly ? "bg-brand-teal text-white" : "hover:bg-gray-50 text-gray-600"
                                  }`}
                                >
                                  One-Time Gift
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-600">Encouraging Note to Student (Optional)</label>
                            <textarea
                              rows={2}
                              placeholder="e.g. Dream big, Ibrahim! We are supporting you with all our hearts..."
                              value={sponsorForm.sponsorMessage}
                              onChange={(e) => setSponsorForm({ ...sponsorForm, sponsorMessage: e.target.value })}
                              className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-teal/35"
                            />
                          </div>

                          {/* Mock Credit Card section for aesthetic completeness */}
                          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/50 space-y-3">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
                              <span>Secure Card Simulator</span>
                              <span className="text-brand-teal flex items-center space-x-1">
                                <Shield className="w-3 h-3" />
                                <span>256-Bit SSL Encrypted</span>
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                              <div className="col-span-2 space-y-0.5">
                                <span className="text-[10px] font-bold text-gray-500">Card Number</span>
                                <input
                                  type="text"
                                  value={sponsorForm.cardNumber}
                                  onChange={(e) => setSponsorForm({ ...sponsorForm, cardNumber: e.target.value })}
                                  className="w-full px-2.5 py-1.5 border bg-white rounded-lg text-xs font-mono-tech text-gray-600"
                                />
                              </div>
                              <div className="space-y-0.5">
                                <span className="text-[10px] font-bold text-gray-500">Expiry & CVC</span>
                                <div className="flex space-x-1.5">
                                  <input
                                    type="text"
                                    value={sponsorForm.cardExpiry}
                                    onChange={(e) => setSponsorForm({ ...sponsorForm, cardExpiry: e.target.value })}
                                    className="w-full px-1.5 py-1.5 border bg-white rounded-lg text-[10px] text-center font-mono-tech text-gray-600"
                                  />
                                  <input
                                    type="password"
                                    value={sponsorForm.cardCvc}
                                    onChange={(e) => setSponsorForm({ ...sponsorForm, cardCvc: e.target.value })}
                                    className="w-full px-1.5 py-1.5 border bg-white rounded-lg text-[10px] text-center font-mono-tech text-gray-600"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3 bg-brand-teal hover:bg-teal-600 text-white rounded-xl text-sm font-bold tracking-wide shadow-md transition-all flex items-center justify-center space-x-2"
                          >
                            <Heart className="w-4 h-4 fill-current" />
                            <span>Authorize Mock Payment of ${sponsorForm.amount}</span>
                          </button>
                        </div>

                      </form>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: VOLUNTEER TEACHER SIGN UP */}
            {activePortalTab === "volunteer" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* Form column */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-brand-primary">Enlist as Volunteer Teacher</h3>
                    <p className="text-xs text-gray-500 font-medium">Teach math, basic literacy, science, or mentor students in weekends or evenings. Even 1 hour a week counts.</p>
                  </div>

                  {volunteerSuccess ? (
                    <div className="p-6 bg-yellow-50 rounded-2xl border border-brand-yellow/30 text-center space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-brand-yellow mx-auto animate-bounce" />
                      <h4 className="font-bold text-brand-primary">Application Received!</h4>
                      <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
                        Thank you for committing your valuable time. Your volunteer application has been saved to the database. We will automatically verified your record shortly!
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-600">Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Bashir Aliyu"
                            value={volunteerForm.name}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-yellow/35 focus:border-brand-yellow"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-600">Email Address *</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. bashir@example.com"
                            value={volunteerForm.email}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-yellow/35 focus:border-brand-yellow"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-600">State in Arewa *</label>
                          <select
                            value={volunteerForm.state}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, state: e.target.value })}
                            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none"
                          >
                            {["Kaduna", "Kano", "Sokoto", "Borno", "Katsina", "Adamawa"].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-600">Subject Focus *</label>
                          <select
                            value={volunteerForm.subject}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, subject: e.target.value })}
                            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none"
                          >
                            <option value="Literacy & Numeracy">Literacy & Numeracy</option>
                            <option value="Mathematics & Basic Science">Mathematics & Basic Science</option>
                            <option value="Exam Prep & Mentoring">Exam Prep & Mentoring</option>
                            <option value="Digital Skills">Digital Skills</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-600">Commitment (Hours/wk) *</label>
                          <input
                            type="number"
                            required
                            min="1"
                            max="20"
                            value={volunteerForm.hours}
                            onChange={(e) => setVolunteerForm({ ...volunteerForm, hours: Number(e.target.value) })}
                            className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600">Short Statement of Motivation</label>
                        <textarea
                          rows={3}
                          placeholder="e.g. I want to help teach literacy because children in Kaduna deserve a foundation to dream big..."
                          value={volunteerForm.message}
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, message: e.target.value })}
                          className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-yellow/35"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-brand-yellow hover:bg-yellow-600 text-white rounded-xl text-sm font-bold tracking-wide shadow-md transition-all flex items-center justify-center space-x-2"
                      >
                        <Users className="w-4 h-4" />
                        <span>Enlist as Verified Teacher</span>
                      </button>
                    </form>
                  )}
                </div>

                {/* Directory / Display column */}
                <div className="lg:col-span-5 bg-brand-bg rounded-2xl p-6 border border-gray-100 space-y-4">
                  <h4 className="font-bold text-brand-primary text-sm flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                    <span>Active Volunteers Directory</span>
                  </h4>
                  <p className="text-[11px] text-gray-500 font-medium">Real-time listing of verified community tutors helping out-of-school children across Arewa.</p>
                  
                  <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                    {volunteers.map((v, idx) => (
                      <div key={idx} className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-center justify-between">
                        <div className="space-y-1">
                          <h5 className="font-bold text-xs text-brand-primary">{v.name}</h5>
                          <div className="flex items-center space-x-2 text-[10px] text-gray-500 font-semibold">
                            <span className="text-brand-accent">{v.state}</span>
                            <span>•</span>
                            <span>{v.subject}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="inline-block text-[10px] bg-brand-yellow/10 text-brand-yellow font-bold px-2 py-0.5 rounded-full">
                            {v.hours} hrs/wk
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: SKILLS MENTOR PORTAL */}
            {activePortalTab === "skills" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-brand-primary">Become a Skills Mentor</h3>
                  <p className="text-xs text-gray-500 font-medium">Help teach tailoring, farming, carpentry, phone repair, welding, graphic design or business basics to young apprentices in Northern Nigeria.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  
                  <div className="space-y-4">
                    <h4 className="font-bold text-brand-primary text-sm">Active Skills & Vocational Curriculums</h4>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { title: "Tailoring", icon: "✂️", status: "Active in Kaduna/Kano" },
                        { title: "Computer Literacy", icon: "💻", status: "Active in Kano/Sokoto" },
                        { title: "Phone Repairs", icon: "📱", status: "Active in Borno" },
                        { title: "Photography", icon: "📷", status: "Active in Kaduna" },
                        { title: "Modern Agriculture", icon: "🌾", status: "Active in Sokoto/Katsina" },
                        { title: "Digital Marketing", icon: "📢", status: "Active in Kaduna" }
                      ].map((s, idx) => (
                        <div key={idx} className="p-3 bg-brand-bg rounded-xl border border-gray-100 space-y-1">
                          <span className="text-xl">{s.icon}</span>
                          <h5 className="text-xs font-bold text-brand-primary pt-1">{s.title}</h5>
                          <p className="text-[10px] text-gray-400 font-semibold">{s.status}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#FCFAF7] rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-bold text-brand-primary text-sm mb-4">Register as Volunteer Mentor</h4>
                    
                    {skillsSuccess ? (
                      <div className="p-6 bg-rose-50 rounded-2xl border border-brand-coral/20 text-center space-y-3">
                        <CheckCircle2 className="w-10 h-10 text-brand-coral mx-auto animate-bounce" />
                        <h5 className="font-bold text-brand-primary">Thank You, Mentor!</h5>
                        <p className="text-xs text-gray-600">Your practical skills mentorship proposal has been recorded. Our regional coordinator will reach out to schedule an introduction with local vocational hubs.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSkillsSubmit} className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-0.5">
                            <label className="text-[10px] font-bold text-gray-500">Your Full Name *</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Maryam Yusuf"
                              value={skillsForm.name}
                              onChange={(e) => setSkillsForm({ ...skillsForm, name: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs"
                            />
                          </div>
                          <div className="space-y-0.5">
                            <label className="text-[10px] font-bold text-gray-500">Your Email *</label>
                            <input
                              type="email"
                              required
                              placeholder="e.g. maryam@example.com"
                              value={skillsForm.email}
                              onChange={(e) => setSkillsForm({ ...skillsForm, email: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-0.5">
                            <label className="text-[10px] font-bold text-gray-500">Skill Field *</label>
                            <select
                              value={skillsForm.skill}
                              onChange={(e) => setSkillsForm({ ...skillsForm, skill: e.target.value })}
                              className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs"
                            >
                              <option value="Tailoring">Tailoring & Apparel</option>
                              <option value="Computer Literacy">Computer Literacy & Design</option>
                              <option value="Phone Repairs">Phone repairs & Hardware</option>
                              <option value="Modern Agriculture">Modern Agriculture & Poultry</option>
                              <option value="Welding & Fabrication">Welding & Fabrication</option>
                            </select>
                          </div>
                          <div className="space-y-0.5">
                            <label className="text-[10px] font-bold text-gray-500">Location Preferred *</label>
                            <select
                              value={skillsForm.location}
                              onChange={(e) => setSkillsForm({ ...skillsForm, location: e.target.value })}
                              className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs"
                            >
                              <option value="Kaduna">Kaduna</option>
                              <option value="Kano">Kano</option>
                              <option value="Sokoto">Sokoto</option>
                              <option value="Katsina">Katsina</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-0.5">
                          <label className="text-[10px] font-bold text-gray-500">Brief Experience & Workshop Details</label>
                          <textarea
                            rows={2}
                            placeholder="Describe your craft, or whether you own a workshop/business where students can apprentice..."
                            value={skillsForm.experience}
                            onChange={(e) => setSkillsForm({ ...skillsForm, experience: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-brand-coral hover:bg-rose-600 text-white rounded-xl text-xs font-bold shadow-md transition-all uppercase tracking-wide"
                        >
                          Send Mentor Proposal
                        </button>
                      </form>
                    )}
                  </div>

                </div>
              </div>
            )}

            {/* TAB 4: MATERIAL DONATION PACK BUILDER */}
            {activePortalTab === "materials" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Pack Builder */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-brand-primary">Pack a Learning Bundle</h3>
                    <p className="text-xs text-gray-500 font-medium">Select materials to include in a custom school backpack. We procure these in local currency and distribute to out-of-school children with photo confirmation.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {packItems.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => togglePackItem(idx)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          item.selected
                            ? "bg-brand-primary/5 border-brand-primary"
                            : "bg-white border-gray-100 hover:border-gray-200"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl select-none">{item.icon}</span>
                          <div>
                            <h5 className="text-xs font-bold text-brand-primary">{item.name}</h5>
                            <p className="text-[10px] text-gray-400 font-bold mt-0.5">${item.cost}</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          item.selected ? "bg-brand-primary border-brand-primary text-white" : "border-gray-200"
                        }`}>
                          {item.selected && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bundle Checkout Simulator */}
                <div className="lg:col-span-5 bg-brand-bg rounded-2xl p-6 border border-gray-100 space-y-4">
                  <h4 className="font-bold text-brand-primary text-sm">Bundle Contribution Summary</h4>
                  
                  <div className="space-y-2 border-b border-gray-200 pb-4">
                    {packItems.filter(i => i.selected).map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs font-semibold text-gray-600">
                        <span>{item.icon} {item.name}</span>
                        <span>${item.cost}</span>
                      </div>
                    ))}
                    {packItems.filter(i => i.selected).length === 0 && (
                      <p className="text-xs text-gray-400 italic">No items selected. Select items from the pack builder list.</p>
                    )}
                  </div>

                  <div className="flex justify-between items-center text-sm font-bold text-brand-primary">
                    <span>Total Pack Cost:</span>
                    <span className="text-brand-accent text-lg">${packTotal}</span>
                  </div>

                  {packSuccess ? (
                    <div className="p-4 bg-teal-50 rounded-xl border border-brand-teal/20 text-center space-y-2">
                      <CheckCircle2 className="w-10 h-10 text-brand-teal mx-auto" />
                      <h5 className="font-bold text-brand-primary text-xs">Donation Completed!</h5>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Thank you for funding this complete student backpack. Your donation will register as a verified learning kit and ship to primary centers.</p>
                    </div>
                  ) : (
                    <form onSubmit={handlePackSubmit} className="space-y-3 pt-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Halima Bello"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          className="w-full px-3 py-2 border bg-white rounded-lg text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Your Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. halima@example.com"
                          value={donorEmail}
                          onChange={(e) => setDonorEmail(e.target.value)}
                          className="w-full px-3 py-2 border bg-white rounded-lg text-xs"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={packTotal === 0}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold shadow-md transition-all uppercase tracking-wide flex items-center justify-center space-x-2 ${
                          packTotal === 0 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-brand-primary hover:bg-brand-primary/90 text-white"
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                        <span>Fund Bundle ($ {packTotal})</span>
                      </button>
                    </form>
                  )}
                </div>

              </div>
            )}

            {/* TAB 5: TRANSPARENCY & BUDGET ALLOCATION */}
            {activePortalTab === "transparency" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-brand-primary">Our Transparency Commitment</h3>
                    <p className="text-xs text-gray-500 font-medium">To maintain trust, 100% of student sponsorship goes directly to buying resources and supporting partners.</p>
                  </div>
                  <span className="bg-brand-teal/10 text-brand-teal text-xs font-extrabold px-3 py-1.5 rounded-full flex items-center space-x-1.5">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Verified Audit Status: Green</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
                  
                  {/* SVG Chart */}
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
                      {/* Circle 1: Admin expenses 3% (Gray/Blue) */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#E2E8F0" strokeWidth="12" />
                      {/* Circle 2: Direct Child Sponsorship 92% (Teal) */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#14B8A6"
                        strokeWidth="12"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.92)}`}
                      />
                      {/* Circle 3: Learning center supplies 5% (Yellow) */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#EAB308"
                        strokeWidth="12"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.05)}`}
                        className="origin-center rotate-45"
                      />
                    </svg>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-center space-x-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-brand-teal inline-block" />
                          <span className="text-xs font-extrabold text-brand-primary">92%</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase">Direct Welfare</p>
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-center space-x-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow inline-block" />
                          <span className="text-xs font-extrabold text-brand-primary">5%</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase">Study Centers</p>
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-center space-x-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block" />
                          <span className="text-xs font-extrabold text-brand-primary">3%</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase">Admin Expense</p>
                      </div>
                    </div>
                  </div>

                  {/* Financial guidelines */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-brand-primary text-sm">How We Manage Funds & Trust</h4>
                    
                    <div className="space-y-3 text-xs text-gray-600 leading-relaxed font-medium">
                      <p>
                        <strong className="text-brand-primary">1. Documented Student Records:</strong> Every child entered on our platform has been personally visited by local community headers, verified as out-of-school, and their legal guardian has consented.
                      </p>
                      <p>
                        <strong className="text-brand-primary">2. No Cash Handouts:</strong> We procure school supplies directly from wholesale local distributors in Northern Nigeria, ensuring absolute cost optimization and zero leakages.
                      </p>
                      <p>
                        <strong className="text-brand-primary">3. Verification Reports:</strong> Sponsors receive physical photo updates of the child holding the textbooks and dressed in their funded uniforms, ensuring absolute validation.
                      </p>
                    </div>

                    <div className="p-3.5 bg-brand-bg rounded-xl border border-gray-100 flex items-center justify-between">
                      <span className="text-xs text-brand-primary font-bold">Annual Financial Audit Book (Mock)</span>
                      <button
                        onClick={() => alert("Simulated Download: One Educate One annual financial ledger is 100% balanced with zero administrative overhead.")}
                        className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg flex items-center space-x-1"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Download Audit Ledger</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* TAB 6: STUDENT SEARCH & LIVE REPORT TRACKING */}
            {activePortalTab === "tracker" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-brand-primary">Student Progress Tracker</h3>
                  <p className="text-xs text-gray-500 font-medium">Search the state school database to view real-time term grades, attendance sheets, and teacher evaluations of our sponsored children.</p>
                </div>

                <form onSubmit={handleTrackerSearch} className="max-w-xl flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Enter student first name (e.g. Amina, Ibrahim, Fatima)..."
                      value={trackerSearch}
                      onChange={(e) => setTrackerSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#6366F1]/30 focus:border-[#6366F1]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#6366F1] hover:bg-[#4F46E5] text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md"
                  >
                    Fetch Report
                  </button>
                </form>

                {trackerError && (
                  <p className="text-xs text-brand-coral font-bold flex items-center space-x-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{trackerError}</span>
                  </p>
                )}

                {trackerResult && (
                  <div className="border border-gray-100 rounded-2xl p-6 bg-brand-bg/40 space-y-6 max-w-2xl">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-center space-x-3.5">
                        <div className={`w-12 h-12 rounded-xl ${trackerResult.student.imageColor} flex items-center justify-center text-white text-base font-bold`}>
                          {trackerResult.student.initials}
                        </div>
                        <div>
                          <h4 className="font-extrabold text-brand-primary text-base">{trackerResult.student.name}</h4>
                          <p className="text-xs text-brand-accent font-semibold">{trackerResult.student.state} State • Age {trackerResult.student.age}</p>
                        </div>
                      </div>
                      <span className="bg-[#6366F1]/10 text-[#6366F1] text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full">
                        Official Academic Record
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase text-gray-400">Current Study Term</span>
                        <p className="text-xs text-brand-primary font-bold">{trackerResult.term}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase text-gray-400">Verified Attendance</span>
                        <p className="text-xs text-brand-primary font-bold">{trackerResult.attendance}</p>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-gray-200/50 pt-4">
                      <span className="text-[10px] font-black uppercase text-gray-400">Term Grades Sheet</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                          <p className="text-[10px] text-gray-400 font-bold">Mathematics</p>
                          <p className="text-lg font-black text-brand-primary mt-1">{trackerResult.grades.mathematics}</p>
                        </div>
                        <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                          <p className="text-[10px] text-gray-400 font-bold">English Literacy</p>
                          <p className="text-lg font-black text-brand-primary mt-1">{trackerResult.grades.english}</p>
                        </div>
                        <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                          <p className="text-[10px] text-gray-400 font-bold">Basic Science</p>
                          <p className="text-lg font-black text-brand-primary mt-1">{trackerResult.grades.basicScience}</p>
                        </div>
                        <div className="p-3 bg-[#FCFAF7] rounded-xl border border-dashed border-brand-yellow text-center">
                          <p className="text-[10px] text-brand-yellow font-bold">Apprentice Class</p>
                          <p className="text-[10px] font-black text-brand-primary mt-1.5 truncate">{trackerResult.grades.skillsClass}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 border-t border-gray-200/50 pt-4">
                      <span className="text-[10px] font-black uppercase text-gray-400">Local Teacher Feedback</span>
                      <p className="text-xs text-gray-600 font-medium leading-relaxed italic bg-white p-3.5 rounded-xl border">
                        "{trackerResult.feedback}"
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </section>

      {/* LONG-TERM GOAL SECTION */}
      <section className="py-16 bg-white border-t border-b border-gray-100" id="goals">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent bg-brand-accent/5 px-3 py-1 rounded-md">
                Our Future Vision
              </span>
              <h2 className="text-3xl font-extrabold text-brand-primary font-serif-editorial">
                Five-Year Growth Roadmap
              </h2>
              <p className="text-base text-gray-600 leading-relaxed font-medium">
                Our long-term goals are focused on scalability and localized self-reliance. Over the next five years, One Educate One aims to establish robust community learning networks across every state in Arewa.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0 font-bold text-xs">
                    5Y
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-primary">Return Thousands of Children to School</h4>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed mt-0.5">
                      Funding tuition, basic uniforms, and learning kits for families who are locked out of schools.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0 font-bold text-xs">
                    5Y
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-primary">Establish Community Learning Networks</h4>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed mt-0.5">
                      Partnering with local schools, mosques, and public learning spots to coordinate evening circles.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-brand-coral/10 text-brand-coral flex items-center justify-center shrink-0 font-bold text-xs">
                    5Y
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-primary">Reduce Youth Unemployment via Skills Training</h4>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed mt-0.5">
                      Guiding children into high-value vocational and digital programs so they are completely employable.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Graphic Stat Board */}
            <div className="bg-brand-bg rounded-3xl p-8 border border-gray-100 space-y-6">
              <h3 className="font-bold text-brand-primary text-base">Key Milestones & Targets</h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-gray-600">
                    <span>Sponsorship Outreach Progress</span>
                    <span>10,000 / 100,000 Children</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2.5 rounded-full">
                    <div className="bg-brand-teal h-2.5 rounded-full" style={{ width: "10%" }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-gray-600">
                    <span>Community Learning Centers</span>
                    <span>12 / 50 Centers Established</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2.5 rounded-full">
                    <div className="bg-brand-yellow h-2.5 rounded-full" style={{ width: "24%" }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-gray-600">
                    <span>Skills Apprentice Mentors</span>
                    <span>45 / 300 Mentors Enlisted</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2.5 rounded-full">
                    <div className="bg-brand-coral h-2.5 rounded-full" style={{ width: "15%" }} />
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest leading-none">Motto Quote</p>
                <p className="text-base font-extrabold text-brand-primary font-serif-editorial italic mt-2 leading-snug">
                  "One Person. One Child. One Future."
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CALL TO ACTION EMOTIONAL BACKDROP BANNER */}
      <section className="py-20 bg-brand-primary text-white relative overflow-hidden text-center" id="join">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/95 to-brand-primary/90" />
        
        {/* Abstract vector flourish */}
        <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-brand-accent/10 blur-xl" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-brand-yellow/10 blur-xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow bg-white/10 px-3.5 py-1.5 rounded-full">
            Become Part of the Movement
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-serif-editorial leading-tight">
            The Future of Arewa Cannot Be Built By Government Alone.
          </h2>

          <p className="text-base sm:text-lg text-gray-200 font-medium leading-relaxed max-w-2xl mx-auto">
            If every educated person helps one child, if every skilled person trains one child, and if every successful person sponsors one child, together we can transform millions of lives.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 text-xs font-extrabold uppercase tracking-widest text-brand-yellow font-mono-tech">
            <span>#OneEducateOne</span>
            <span className="text-white/30">•</span>
            <span>#EducateArewa</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 max-w-md mx-auto">
            <a
              href="#portal"
              onClick={() => setActivePortalTab("sponsor")}
              className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent/90 text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition-all text-sm"
            >
              Start Sponsorship Program
            </a>
            <a
              href="#portal"
              onClick={() => setActivePortalTab("volunteer")}
              className="w-full sm:w-auto bg-white text-brand-primary hover:bg-gray-100 font-bold px-8 py-3.5 rounded-full shadow-lg transition-all text-sm"
            >
              Enlist to Teach
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-primary border-t border-white/10 text-white/70 py-12 text-sm" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* OEO Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center p-1.5">
                  <span className="text-white text-[10px] font-black leading-none">OEO</span>
                </div>
                <div>
                  <h4 className="text-sm font-extrabold font-serif-editorial tracking-tight">{t.brandName}</h4>
                  <p className="text-[8px] tracking-widest text-brand-yellow font-semibold leading-none uppercase">{t.brandSubtitle}</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed font-medium">
                An active, community-integrated initiative restoring out-of-school children to classrooms and vocational programs across Arewa, Nigeria.
              </p>
            </div>

            {/* Links Column */}
            <div className="space-y-4">
              <h5 className="text-white font-bold text-xs uppercase tracking-wider">Quick Navigation</h5>
              <div className="flex flex-col space-y-2 text-xs font-semibold">
                <a href="#about" className="hover:text-white transition-colors">Our Mission & Problem</a>
                <a href="#programs" className="hover:text-white transition-colors">Our Solution & Strategy</a>
                <a href="#portal" className="hover:text-white transition-colors">Interactive Sponsorship Finder</a>
                <a href="#strategy-grid" className="hover:text-white transition-colors">Five Core Strategy Pillars</a>
              </div>
            </div>

            {/* Sponsorship quick access */}
            <div className="space-y-4">
              <h5 className="text-white font-bold text-xs uppercase tracking-wider">Sponsorship States</h5>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <a href="#portal" onClick={() => { setSelectedState("Kaduna"); setActivePortalTab("sponsor"); }} className="hover:text-white transition-colors">Kaduna State</a>
                <a href="#portal" onClick={() => { setSelectedState("Kano"); setActivePortalTab("sponsor"); }} className="hover:text-white transition-colors">Kano State</a>
                <a href="#portal" onClick={() => { setSelectedState("Sokoto"); setActivePortalTab("sponsor"); }} className="hover:text-white transition-colors">Sokoto State</a>
                <a href="#portal" onClick={() => { setSelectedState("Borno"); setActivePortalTab("sponsor"); }} className="hover:text-white transition-colors">Borno State</a>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <h5 className="text-white font-bold text-xs uppercase tracking-wider">Reach the Initiative</h5>
              <p className="text-xs leading-relaxed font-medium">
                Headquarters: Kaduna Civic Center, Arewa, Northern Nigeria.<br />
                Email: contact@oneeducateone.org<br />
                Tel: +234 (0) 803 123 4567
              </p>
            </div>

          </div>

          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs font-semibold">
            <p>© {new Date().getFullYear()} ONE EDUCATE ONE (OEO) INITIATIVE. All Rights Reserved.</p>
            <p className="mt-2 sm:mt-0 text-white/40">"One Person. One Child. One Future."</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
