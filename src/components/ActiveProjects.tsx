import { projects } from '../data/dashboard';

export function ActiveProjects() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Active Projects
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {projects.map((p, i) => (
          <a key={i} href={p.vscodeUrl} className="block border border-slate-800 rounded-lg p-3 hover:border-indigo-700 transition-colors">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-slate-200">{p.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{p.description}</p>
              </div>
              <span className="text-xs text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded-full flex-shrink-0">
                {p.status}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-600">{p.stack}</span>
              <span className="text-slate-700">·</span>
              <span className="text-xs text-slate-400">{p.currentTask}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
