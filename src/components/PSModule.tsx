import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

type Week = {
  id: number;
  title: string;
  activity: string;
  image: string;
};

const STORAGE_KEY = "psModuleWeeks";

const defaultActivities: Week[] = [
  { 
    id: 1, 
    title: "Week 1", 
    activity: "Introduction to Professional Skills",
    image: "/icons/introduction.jpg"
  },
  { 
    id: 2, 
    title: "Week 2", 
    activity: "Crafting An Effective CV",
    image: "/icons/cv.jpg"
  },
  { 
    id: 3, 
    title: "Week 3", 
    activity: "Mock Interview Session",
    image: "/icons/interview.jpg"
  },
  { 
    id: 4, 
    title: "Week 4", 
    activity: "Interview Preparation",
    image: "/icons/interview-prep.jpg"
  },
  { 
    id: 5, 
    title: "Week 5", 
    activity: "Writing Professional Emails",
    image: "/icons/email.jpg"
  },
  { 
    id: 6, 
    title: "Week 6", 
    activity: "Professional Phone Conversations",
    image: "/icons/phone.jpg"
  },
  { 
    id: 7, 
    title: "Week 7", 
    activity: "Professional Dining Etiquette",
    image: "/icons/dining.jpg"
  },
  { 
    id: 8, 
    title: "Week 8", 
    activity: "Emotional Intelligence",
    image: "/icons/emotional.jpg"
  },
  { 
    id: 9, 
    title: "Week 9", 
    activity: "Portfolio Management",
    image: "/icons/portfolio.jpg"
  },
  { 
    id: 10, 
    title: "Week 10", 
    activity: "Writing & Identifying Abstracts",
    image: "/icons/writing.jpg"
  },
  { 
    id: 11, 
    title: "Week 11", 
    activity: "Meeting Terminology & Conduct",
    image: "/icons/meeting.jpg"
  },
  { 
    id: 12, 
    title: "Week 12", 
    activity: "Our Food Fiesta",
    image: "/icons/food.jpg"
  },
];

const PSModule = () => {
  const [weeks, setWeeks] = useState<Week[]>(defaultActivities);
  const navigate = useNavigate(); // Initialize useNavigate

  // Load saved weeks from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Week[];
        // Basic validation: ensure length matches defaults
        if (Array.isArray(parsed) && parsed.length === defaultActivities.length) {
          setWeeks(parsed);
        }
      }
    } catch (e) {
      // ignore parse errors and keep defaults
      // console.warn("Failed to read PS Module data:", e);
    }
  }, []);

  // Save to localStorage whenever weeks change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(weeks));
    } catch (e) {
      // ignore
    }
  }, [weeks]);

  const updateWeek = (id: number, activity: string) => {
    setWeeks((prev) => prev.map((w) => (w.id === id ? { ...w, activity } : w)));
  };

  const handleDetailsClick = (id: number) => {
    navigate(`/ps/week/${id}`); // Use navigate instead of href
  };

  return (
    <section id="ps-module" className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          PS <span className="text-gradient">Module</span>
        </h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-6">
          This section outlines the 12-week plan and activities for the PS Module. Click "Details" to view full session information.
        </p>

        <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {weeks.map((w) => (
            <article
              key={w.id}
              className="relative p-4 rounded-lg flex flex-col h-full transition-transform hover:scale-[1.02] overflow-hidden group min-h-[200px]"
              style={{
                backgroundImage: `url(${w.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Slight dark overlay for contrast (lighter so image stays sharp) */}
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/20 transition-colors" />

              {/* Content (on top of image) */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl md:text-2xl lg:text-2xl font-extrabold text-white drop-shadow-lg">{w.title}</h3>
                  <span className="text-sm text-white/80 px-2 py-1 rounded bg-white/5">{`#${w.id}`}</span>
                </div>

                <div className="mt-2 flex flex-col w-full flex-1">
                  <div className="w-full h-full rounded-md p-3 bg-white/10 text-white font-semibold whitespace-pre-wrap">
                    {w.activity}
                  </div>

                  <div className="mt-3">
                    <button
                      onClick={() => handleDetailsClick(w.id)} // Use onClick instead of href
                      className="inline-block px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-semibold shadow-sm hover:opacity-90"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PSModule;