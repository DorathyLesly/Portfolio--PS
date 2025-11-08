import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import "../components/PSModule.css";

type Week = {
  id: number;
  title: string;
  activity: string;
  image: string;
};

type WeekDetail = {
  id: number;
  title: string;
  activity: string;
  image: string;
  instructor: string;
  date: string;
  overview: string;
  keyTopics: string[];
  topicSummary: string;
  learned: string;
  futureImplementation: string;
};

// TODO: Place your week images in the public/ps-weeks folder
// Then update the image filenames below (keep the /ps-weeks/ prefix)
const customImages = {
  1: "/ps-weeks/week1-1.jpeg",
  2: "/ps-weeks/week2-3.jpeg",
  3: "/ps-weeks/week4.jpg",
  4: "/ps-weeks/week5.jpeg",
  5: "/ps-weeks/week6.jpeg",
  6: "/ps-weeks/week7.jpeg",
  7: "/ps-weeks/week8.jpeg",
  8: "/ps-weeks/week9.jpeg",
  9: "/ps-weeks/week10.jpeg",
  10: "/ps-weeks/week11.jpeg",
  11: "/ps-weeks/week12.jpg",
  12: "/ps-weeks/food.jpeg",
};

const defaultWeeks: WeekDetail[] = [
  {
    id: 1,
    title: "Week 1",
    activity: "Introduction to Professional Skills",
    image: customImages[1],
    instructor: "Ms. Gowrisha",
    date: "2025-01-15",
    overview: "This session introduces the fundamentals of professional skills essential for workplace success. We covered communication basics, workplace etiquette, and personal branding.",
    keyTopics: [
      "Importance of Professional Skills",
      "Communication Fundamentals",
      "Workplace Etiquette",
      "Personal Branding",
      "Professional Image"
    ],
    topicSummary: "Understanding the foundational elements that contribute to professional success and how to cultivate them.",
    learned: "Gained insights into the core aspects of professionalism and how they impact career growth and workplace relationships.",
    futureImplementation: "Plan to apply active listening techniques in daily communications and maintain consistent professional standards in all interactions."
  },
  {
    id: 2,
    title: "Week 2",
    activity: "Crafting An Effective CV",
    image: customImages[2],
    instructor: "Ms. Gowrisha",
    date: "2025-01-22",
    overview: "This session focused on creating compelling CVs that stand out to employers. We discussed structure, content optimization, and tailoring CVs for specific roles.",
    keyTopics: [
      "CV Structure and Layout",
      "Keyword Optimization",
      "Achievement-Based Descriptions",
      "Tailoring for Roles",
      "Common CV Mistakes"
    ],
    topicSummary: "Mastering the art of CV creation to effectively showcase skills and experiences to potential employers.",
    learned: "Learned how to present professional experiences effectively and optimize CV content for applicant tracking systems.",
    futureImplementation: "Will regularly update my CV with new achievements and customize it for each job application."
  },
  {
    id: 3,
    title: "Week 4",
    activity: "Mock Interview Session",
    image: customImages[3],
    instructor: "Ms. Gowrisha",
    date: "2025-01-29",
    overview: "Practical interview preparation through mock sessions. We practiced common interview questions and received feedback on performance.",
    keyTopics: [
      "Common Interview Questions",
      "Behavioral Interview Techniques",
      "Body Language and Presentation",
      "Answer Structuring (STAR Method)",
      "Handling Difficult Questions"
    ],
    topicSummary: "Developing confidence and competence in interview situations through practical exercises and feedback.",
    learned: "Improved my ability to articulate experiences clearly and handle challenging questions with composure.",
    futureImplementation: "Will continue practicing interview responses and work on maintaining confident body language during conversations."
  },
  {
    id: 4,
    title: "Week 5",
    activity: "Interview Skills",
    image: customImages[4],
    instructor: "Ms. Gowrisha",
    date: "2025-02-05",
    overview: "Advanced interview preparation focusing on research, strategy, and follow-up techniques. We discussed different interview formats and how to prepare accordingly.",
    keyTopics: [
      "Company Research Techniques",
      "Interview Format Variations",
      "Question Preparation Strategies",
      "Follow-Up Best Practices",
      "Virtual Interview Tips"
    ],
    topicSummary: "Comprehensive preparation strategies to excel in various interview formats and leave lasting positive impressions.",
    learned: "Understood the importance of thorough company research and how to tailor responses to align with organizational values.",
    futureImplementation: "Will create a personalized interview preparation checklist and conduct mock interviews with peers regularly."
  },
  {
    id: 5,
    title: "Week 6",
    activity: "Writing Professional Emails",
    image: customImages[5],
    instructor: "Ms. Gowrisha",
    date: "2025-02-12",
    overview: "Mastering the art of professional email communication. We covered tone, structure, and etiquette for various business scenarios.",
    keyTopics: [
      "Email Structure and Formatting",
      "Tone and Professionalism",
      "Subject Line Best Practices",
      "Response Timing and Etiquette",
      "Cross-Cultural Email Communication"
    ],
    topicSummary: "Developing clear, concise, and professional email communication skills for diverse business contexts.",
    learned: "Learned how to craft emails that convey professionalism while being respectful of recipients' time.",
    futureImplementation: "Will implement structured email templates for common scenarios and proofread all professional correspondence."
  },
  {
    id: 6,
    title: "Week 7",
    activity: "Professional Phone Conversations",
    image: customImages[6],
    instructor: "Ms. Gowrisha",
    date: "2025-02-19",
    overview: "Techniques for conducting professional phone conversations. We focused on clarity, etiquette, and handling various call scenarios.",
    keyTopics: [
      "Phone Call Structure",
      "Voice Clarity and Tone",
      "Call Initiation and Closure",
      "Handling Difficult Calls",
      "Voicemail Best Practices"
    ],
    topicSummary: "Enhancing telephone communication skills to build rapport and convey professionalism without visual cues.",
    learned: "Gained confidence in initiating and managing phone conversations professionally, even in unexpected situations.",
    futureImplementation: "Will prepare key points before important calls and practice active listening during all telephone interactions."
  },
  {
    id: 7,
    title: "Week 8",
    activity: "Professional Dining Etiquette",
    image: customImages[7],
    instructor: "Ms. Gowrisha",
    date: "2025-02-26",
    overview: "Understanding dining etiquette for professional settings. We covered table manners, cultural considerations, and networking opportunities.",
    keyTopics: [
      "Table Setting Knowledge",
      "Utensil Usage Guidelines",
      "Cultural Dining Considerations",
      "Networking During Meals",
      "Business Meal Expenses"
    ],
    topicSummary: "Navigating formal dining situations with confidence while representing oneself and organization professionally.",
    learned: "Acquired practical knowledge of dining etiquette that enhances professional networking opportunities.",
    futureImplementation: "Will observe dining customs when traveling and prepare conversation topics for business meals."
  },
  {
    id: 8,
    title: "Week 9",
    activity: "Emotional Intelligence",
    image: customImages[8],
    instructor: "Ms. Gowrisha",
    date: "2025-03-05",
    overview: "Developing emotional intelligence for workplace success. We explored self-awareness, empathy, and relationship management skills.",
    keyTopics: [
      "Self-Awareness and Regulation",
      "Empathy Development",
      "Social Skills Enhancement",
      "Motivation and Resilience",
      "Conflict Resolution Techniques"
    ],
    topicSummary: "Cultivating emotional intelligence to improve interpersonal relationships and leadership effectiveness.",
    learned: "Recognized the impact of emotions on decision-making and developed strategies for managing emotional responses.",
    futureImplementation: "Will practice mindfulness techniques and seek feedback on emotional responses in team settings."
  },
  {
    id: 9,
    title: "Week 10",
    activity: "Portfolio Management",
    image: customImages[9],
    instructor: "Ms. Gowrisha",
    date: "2025-03-12",
    overview: "Creating and maintaining professional portfolios. We discussed digital portfolios, content curation, and presentation techniques.",
    keyTopics: [
      "Portfolio Content Selection",
      "Digital Portfolio Platforms",
      "Visual Design Principles",
      "Content Organization Strategies",
      "Portfolio Maintenance"
    ],
    topicSummary: "Building compelling professional portfolios that effectively showcase skills, experiences, and achievements.",
    learned: "Understood how to strategically curate portfolio content to align with career goals and target audiences.",
    futureImplementation: "Will regularly update my portfolio with recent projects and seek peer reviews for continuous improvement."
  },
  {
    id: 10,
    title: "Week 11",
    activity: "Writing & Identifying Abstracts",
    image: customImages[10],
    instructor: "Ms. Gowrisha",
    date: "2025-03-19",
    overview: "Mastering abstract writing and analysis skills. We covered structure, conciseness, and critical evaluation techniques.",
    keyTopics: [
      "Abstract Structure and Components",
      "Concise Writing Techniques",
      "Critical Analysis Skills",
      "Research Summary Creation",
      "Peer Review Processes"
    ],
    topicSummary: "Developing skills to create informative abstracts and critically evaluate existing research summaries.",
    learned: "Improved ability to distill complex information into clear, concise summaries while identifying key research elements.",
    futureImplementation: "Will apply abstract writing principles to project documentation and practice evaluating research papers."
  },
  {
    id: 11,
    title: "Week 12",
    activity: "Meeting Terminology & Conduct",
    image: customImages[11],
    instructor: "Ms. Gowrisha",
    date: "2025-03-26",
    overview: "Professional meeting participation and facilitation skills. We covered terminology, roles, and effective meeting conduct.",
    keyTopics: [
      "Meeting Terminology Mastery",
      "Pre-Meeting Preparation",
      "Active Participation Techniques",
      "Meeting Facilitation Skills",
      "Post-Meeting Follow-Up"
    ],
    topicSummary: "Enhancing meeting effectiveness through proper preparation, active participation, and follow-through actions.",
    learned: "Gained confidence in contributing meaningfully to meetings and understanding various participant roles.",
    futureImplementation: "Will implement structured note-taking during meetings and volunteer for facilitation opportunities."
  },
  {
    id: 12,
    title: "Week 13",
    activity: "Our Food Fiesta",
    image: customImages[12],
    instructor: "Ms. Gowrisha",
    date: "2025-04-02",
    overview: "Celebrating cultural diversity through food and social interaction. We explored cross-cultural communication through culinary experiences.",
    keyTopics: [
      "Cultural Food Traditions",
      "Cross-Cultural Communication",
      "Event Organization Skills",
      "Team Collaboration",
      "Cultural Sensitivity"
    ],
    topicSummary: "Experiencing cultural diversity through food while developing social and collaborative skills in informal settings.",
    learned: "Appreciated the role of shared experiences in building team cohesion and cross-cultural understanding.",
    futureImplementation: "Will organize similar cultural exchange events and continue exploring diverse perspectives in team settings."
  }
];

const PSWeekDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [weekData, setWeekData] = useState<WeekDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeekData = () => {
      try {
        const weekId = parseInt(id || "1", 10);
        const week = defaultWeeks.find(w => w.id === weekId) || defaultWeeks[0];
        setWeekData(week);
      } catch (error) {
        console.error("Error loading week data:", error);
        setWeekData(defaultWeeks[0]);
      } finally {
        setLoading(false);
      }
    };

    loadWeekData();
  }, [id]);

  const goToPrevious = () => {
    const currentId = weekData?.id || 1;
    const prevId = currentId > 1 ? currentId - 1 : 12;
    navigate(`/ps/week/${prevId}`);
  };

  const goToNext = () => {
    const currentId = weekData?.id || 1;
    const nextId = currentId < 12 ? currentId + 1 : 1;
    navigate(`/ps/week/${nextId}`);
  };

  const goToHome = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white white-background">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  if (!weekData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white white-background">
        <div className="text-center bg-gray-100/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-200/50">
          <h2 className="text-3xl font-bold text-gray-800">Week not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white white-background py-0 px-4 sm:px-6 relative overflow-hidden background-elements">
      {/* Animated Background Icons */}
      <div className="background-icons">
        {/* Generate 20 animated icons with different animations */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`background-icon ${i % 3 === 0 ? 'floating-icon' : i % 3 === 1 ? 'floating-icon-2' : ''}`}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.7}s`,
              fontSize: `${Math.random() * 15 + 15}px`,
              animationDuration: `${Math.random() * 5 + 6}s`,
            }}
          >
            {/* Professional Skills Icons */}
            {i % 7 === 0 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 19a6 6 0 0 0-12 0"/>
                <circle cx="8" cy="9" r="4"/>
                <line x1="19" y1="8" x2="19" y2="14"/>
                <line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
            )}
            {i % 7 === 1 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            )}
            {i % 7 === 2 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            )}
            {i % 7 === 3 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            )}
            {i % 7 === 4 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            )}
            {i % 7 === 5 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            )}
            {i % 7 === 6 && (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            )}
          </div>
        ))}
      </div>
      
      <div className="max-w-4xl mx-auto pt-8 pb-16">
        {/* Glass Card Container */}
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-200/50 glow-effect ps-fade-in">
          {/* Header with Background Image */}
          <div 
            className="h-72 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${weekData.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white animate-blink mb-2">
                {weekData.title}
              </h1>
              <p className="text-2xl text-white/90">{weekData.activity}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Meta Information */}
            <div className="flex flex-wrap items-center justify-between gap-6 mb-10 pb-6 border-b border-gray-200 ps-slide-in-left">
              <div className="bg-gray-100/50 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50">
                <h2 className="text-xl font-semibold text-gray-800">Instructor: <span className="font-normal">{weekData.instructor}</span></h2>
                <p className="text-gray-600 mt-1">Date: {weekData.date}</p>
              </div>
              <div className="bg-blue-500/10 text-blue-800 px-5 py-3 rounded-full text-lg font-medium border border-blue-400/20">
                Session #{weekData.id}
              </div>
            </div>

            {/* Session Overview */}
            <div className="mb-10 ps-slide-in-right">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">Session Overview</h3>
              <p className="text-gray-700 text-lg leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-200/50">
                {weekData.overview}
              </p>
            </div>

            {/* Key Topics Covered */}
            <div className="mb-10 ps-slide-in-left">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">Key Topics Covered</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {weekData.keyTopics.map((topic, index) => (
                  <div 
                    key={index} 
                    className="flex items-start bg-gray-50 p-4 rounded-xl border border-gray-200/50 hover:bg-gray-100 transition-all duration-300"
                    style={{ animation: `fadeIn 0.5s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
                  >
                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center mt-1 mr-4">
                      <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 text-lg">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Topic Summary */}
            <div className="mb-10 ps-slide-in-right">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">Topic Summary</h3>
              <p className="text-gray-700 text-lg leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-200/50">
                {weekData.topicSummary}
              </p>
            </div>

            {/* What Was Learned */}
            <div className="mb-10 ps-slide-in-left">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">What Was Learned</h3>
              <p className="text-gray-700 text-lg leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-200/50">
                {weekData.learned}
              </p>
            </div>

            {/* What I Plan to Implement in the Future */}
            <div className="mb-6 ps-slide-in-right">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">What I Plan to Implement in the Future</h3>
              <p className="text-gray-700 text-lg leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-200/50">
                {weekData.futureImplementation}
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t border-gray-200 mt-10">
              <Button 
                onClick={goToPrevious}
                className="flex items-center gap-2 bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 px-6 py-3 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous Week
              </Button>
              
              <Button 
                onClick={goToHome}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md"
              >
                Home
              </Button>
              
              <Button 
                onClick={goToNext}
                className="flex items-center gap-2 bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 px-6 py-3 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md"
              >
                Next Week
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PSWeekDetail;