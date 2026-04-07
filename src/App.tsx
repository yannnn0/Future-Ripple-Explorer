import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sidebar } from "./components/HistorySidebar";
import { InputHero } from "./components/InputHero";
import { BentoGrid } from "./components/BentoGrid";
import { LanguageToggle } from "./components/LanguageToggle";
import { generateRippleReport } from "./services/gemini";
import { Session } from "./types";
import { clsx } from "clsx";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";

function AppContent() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { language, t } = useLanguage();

  // Load sessions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("ripple_sessions");
    if (saved) {
      try {
        setSessions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load sessions", e);
      }
    }
  }, []);

  // Save sessions to localStorage
  useEffect(() => {
    localStorage.setItem("ripple_sessions", JSON.stringify(sessions));
  }, [sessions]);

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    try {
      const report = await generateRippleReport(prompt, language);
      const newSession: Session = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        report: { ...report, prompt } // Ensure prompt is saved
      };
      
      setSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(newSession.id);
    } catch (error) {
      console.error("Failed to generate report", error);
      alert(t.errorGenerating);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      setCurrentSessionId(undefined);
    }
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-pink-500/30 selection:text-pink-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <LanguageToggle />

      <Sidebar
        sessions={sessions}
        onSelectSession={(s) => setCurrentSessionId(s.id)}
        onDeleteSession={handleDeleteSession}
        currentSessionId={currentSessionId}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <motion.main
        layout
        className={clsx(
          "relative z-10 transition-all duration-300 min-h-screen flex flex-col",
          isSidebarOpen ? "md:ml-80" : "ml-0"
        )}
      >
        <div className="flex-1 flex flex-col items-center justify-start pt-12 pb-20 px-4 md:px-8">
          
          {/* Input Section - Moves up when content exists */}
          <motion.div
            layout
            className={clsx(
              "w-full transition-all duration-500",
              currentSession ? "max-w-4xl mb-8" : "max-w-3xl mt-[20vh]"
            )}
          >
            <InputHero onSubmit={handleGenerate} isLoading={isLoading} />
          </motion.div>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <div className="w-16 h-16 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mb-4" />
                <p className="text-blue-200/70 animate-pulse font-mono text-sm tracking-widest uppercase">
                  {t.analyzing}
                </p>
              </motion.div>
            ) : currentSession ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <BentoGrid report={currentSession.report} />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </motion.main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
