import { systemNotes, lastUpdated } from '../data/dashboard';

export function SystemHealth() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        System Health
      </h2>
      <div className="space-y-2.5">
        {systemNotes.map((note, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className={note.status === 'ok' ? 'text-green-400' : 'text-red-400'}>
              {note.status === 'ok' ? '✓' : '✗'}
            </span>
            <div>
              <p className="text-sm text-slate-300">{note.label}</p>
              <p className="text-xs text-slate-600">{note.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-700 mt-4 pt-4 border-t border-slate-800">
        Last updated: {lastUpdated} · Tell Claude to update this dashboard
      </p>
    </div>
  );
}
