import { useLanguage } from "../contexts/LanguageContext";
import { clsx } from "clsx";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-2 glass-panel rounded-full p-1">
      <button
        onClick={() => setLanguage('en')}
        className={clsx(
          "px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",
          language === 'en' 
            ? "bg-white/20 text-white shadow-sm" 
            : "text-white/50 hover:text-white/80"
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('zh')}
        className={clsx(
          "px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",
          language === 'zh' 
            ? "bg-white/20 text-white shadow-sm" 
            : "text-white/50 hover:text-white/80"
        )}
      >
        中
      </button>
    </div>
  );
}
