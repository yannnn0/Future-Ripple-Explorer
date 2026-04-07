import { motion, AnimatePresence } from "motion/react";
import { Clock, Trash2, ChevronLeft, ChevronRight, History } from "lucide-react";
import { Session } from "../types";
import { clsx } from "clsx";
import { useLanguage } from "../contexts/LanguageContext";

interface SidebarProps {
  sessions: Session[];
  onSelectSession: (session: Session) => void;
  onDeleteSession: (id: string) => void;
  currentSessionId?: string;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ sessions, onSelectSession, onDeleteSession, currentSessionId, isOpen, setIsOpen }: SidebarProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "fixed top-6 left-6 z-50 p-3 glass-panel rounded-full hover:bg-white/10 transition-all duration-300 group",
          isOpen ? "translate-x-64" : "translate-x-0"
        )}
        aria-label="Toggle History"
      >
        {isOpen ? (
          <ChevronLeft className="w-5 h-5 text-white/70 group-hover:text-white" />
        ) : (
          <History className="w-5 h-5 text-white/70 group-hover:text-white" />
        )}
      </button>

      {/* Sidebar Panel */}
      <motion.div
        initial={{ x: -320 }}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 left-0 h-full w-80 glass-panel border-r border-white/10 z-40 flex flex-col"
        style={{ backdropFilter: "blur(20px)" }}
      >
        <div className="p-6 pt-24 border-b border-white/10">
          <h2 className="font-mono text-xs uppercase tracking-widest text-blue-200/50 flex items-center gap-2 mb-1">
            {t.history}
          </h2>
          <p className="text-xs text-white/30">
            {sessions.length} {t.ripplesDiscovered}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {sessions.length === 0 ? (
            <div className="text-center text-white/20 py-10 text-sm italic">
              {t.startJourney}
            </div>
          ) : (
            sessions.map((session) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={session.id}
                className={clsx(
                  "group relative p-4 rounded-xl cursor-pointer transition-all duration-200 border",
                  currentSessionId === session.id
                    ? "bg-white/10 border-blue-400/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                    : "bg-transparent border-transparent hover:bg-white/5 hover:border-white/5"
                )}
                onClick={() => onSelectSession(session)}
              >
                <h3 className="text-sm font-medium text-white/90 line-clamp-2 mb-2 leading-snug">
                  {session.report.prompt}
                </h3>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-white/30 font-mono">
                    {new Date(session.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 hover:text-red-200 rounded-md transition-all"
                    title={t.deleteRipple}
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
      
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
