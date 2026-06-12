import { owner, lastUpdated } from '../data/dashboard';

export function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <header className="border-b border-slate-700 bg-slate-900 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">
            AI Ops Expert — Command Center
          </h1>
          <p className="text-sm text-slate-400">{owner.name} · {owner.location} · {owner.website}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-300">{today}</p>
          <p className="text-xs text-slate-500">Last updated: {lastUpdated}</p>
        </div>
      </div>
    </header>
  );
}
