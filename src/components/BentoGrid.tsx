import { motion } from "motion/react";
import { RippleReport } from "../types";
import { GlassCard } from "./GlassCard";
import ReactMarkdown from "react-markdown";
import { useLanguage } from "../contexts/LanguageContext";

interface BentoGridProps {
  report: RippleReport;
}

export function BentoGrid({ report }: BentoGridProps) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 max-w-7xl mx-auto">
      {/* Summary - Large Hero Card */}
      <GlassCard className="col-span-1 md:col-span-3 lg:col-span-2 row-span-2 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
        <h2 className="text-sm uppercase tracking-widest text-blue-300 mb-2 font-mono">{t.executiveSummary}</h2>
        <h3 className="text-2xl font-bold mb-4 text-white leading-tight">{report.prompt}</h3>
        <div className="text-blue-100/80 leading-relaxed text-lg">
          <ReactMarkdown>{report.summary}</ReactMarkdown>
        </div>
      </GlassCard>

      {/* Immediate Impacts */}
      <div className="col-span-1 md:col-span-3 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {report.immediateImpacts.map((impact, index) => (
          <GlassCard key={index} delay={index * 0.1} className="bg-white/5 hover:bg-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-emerald-300 bg-emerald-900/30 px-2 py-1 rounded-full">
                {impact.domain}
              </span>
              <span className="text-xs text-white/40">{t.firstOrder}</span>
            </div>
            <p className="text-sm text-white/90">{impact.impact}</p>
          </GlassCard>
        ))}
      </div>

      {/* Ripple Effects - The "Cascading" Section */}
      <GlassCard className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 bg-gradient-to-br from-indigo-900/20 to-blue-900/10">
        <h2 className="text-sm uppercase tracking-widest text-indigo-300 mb-4 font-mono flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"/>
          {t.rippleEffects}
        </h2>
        <div className="space-y-4">
          {report.rippleEffects.map((effect, index) => (
            <div key={index} className="relative pl-4 border-l border-indigo-500/30 group">
              <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500/50 group-hover:bg-indigo-400 transition-colors" />
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs font-bold text-indigo-200">{effect.domain}</span>
                <span className="text-[10px] uppercase tracking-wider text-white/30">{effect.order} {t.order}</span>
              </div>
              <p className="text-sm text-white/70 group-hover:text-white transition-colors">{effect.impact}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Scenarios - The "Future" Section */}
      <div className="col-span-1 md:col-span-1 lg:col-span-2 grid grid-cols-1 gap-4">
        {report.scenarios.map((scenario, index) => (
          <GlassCard key={index} delay={0.3 + index * 0.1} className="border-l-4 border-l-pink-500/50">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-pink-100">{scenario.title}</h4>
              <span className={`text-[10px] px-2 py-0.5 rounded border ${
                scenario.likelihood === 'High' ? 'border-green-500/30 text-green-300' :
                scenario.likelihood === 'Medium' ? 'border-yellow-500/30 text-yellow-300' :
                'border-red-500/30 text-red-300'
              }`}>
                {scenario.likelihood} {t.probability}
              </span>
            </div>
            <p className="text-sm text-white/60 mb-3 italic">"{scenario.description}"</p>
            <div className="flex flex-wrap gap-2">
              {scenario.tags.map(tag => (
                <span key={tag} className="text-[10px] text-pink-200/50 bg-pink-900/20 px-1.5 py-0.5 rounded">
                  #{tag}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
