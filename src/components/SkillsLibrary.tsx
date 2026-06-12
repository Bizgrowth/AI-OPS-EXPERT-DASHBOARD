import { skills } from '../data/dashboard';

const PHASE_LABELS: Record<number, string> = {
  0: 'Built-in',
  1: 'Income',
  2: 'System',
  3: 'Delivery',
};

const PHASE_COLORS: Record<number, string> = {
  0: 'text-slate-400 bg-slate-800',
  1: 'text-green-400 bg-green-950',
  2: 'text-yellow-400 bg-yellow-950',
  3: 'text-blue-400 bg-blue-950',
};

const PHASE_DOT: Record<number, string> = {
  0: 'bg-slate-400',
  1: 'bg-green-400',
  2: 'bg-yellow-400',
  3: 'bg-blue-400',
};

export function SkillsLibrary() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Skills Library
      </h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <div key={i} className="group relative cursor-default">
            <span className={`text-xs font-mono px-2.5 py-1 rounded-lg ${PHASE_COLORS[skill.phase]}`}>
              {skill.name}
            </span>
            <div className="absolute bottom-full left-0 mb-1 hidden group-hover:block z-10 bg-slate-700 text-xs text-slate-200 px-2 py-1 rounded whitespace-nowrap">
              {skill.description}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-4 flex-wrap">
        {[1, 2, 3, 0].map(phase => (
          <div key={phase} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full inline-block ${PHASE_DOT[phase]}`} />
            <span className="text-xs text-slate-500">{PHASE_LABELS[phase]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
