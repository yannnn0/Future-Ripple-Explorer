import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

interface InputHeroProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
}

export function InputHero({ onSubmit, isLoading }: InputHeroProps) {
  const [prompt, setPrompt] = useState("");
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto text-center py-12 md:py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200">
          {t.appTitle}
        </h1>
        <p className="text-lg md:text-xl text-blue-100/70 mb-8 max-w-2xl mx-auto">
          {t.appSubtitle}
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="relative max-w-2xl mx-auto group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
        <div className="relative flex items-center">
          <Sparkles className="absolute left-4 text-blue-300 w-5 h-5 animate-pulse" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="w-full glass-input rounded-full py-4 pl-12 pr-16 text-lg placeholder:text-blue-200/30 focus:ring-2 focus:ring-blue-400/50"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="absolute right-2 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/50 border-t-transparent rounded-full animate-spin" />
            ) : (
              <ArrowRight className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
