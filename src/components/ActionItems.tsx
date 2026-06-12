import { actionItems } from '../data/dashboard';

export function ActionItems() {
  const high = actionItems.filter(i => i.priority === 'high' && !i.done);
  const medium = actionItems.filter(i => i.priority !== 'high' && !i.done);
  const done = actionItems.filter(i => i.done);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Today's Actions
      </h2>
      {high.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-red-400 font-medium mb-2">🔥 Revenue First</p>
          {high.map(item => (
            <div key={item.id} className="flex items-start gap-2 py-1.5">
              <div className="w-4 h-4 rounded border border-red-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-200">{item.text}</span>
            </div>
          ))}
        </div>
      )}
      {medium.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-slate-500 font-medium mb-2">Build Tasks</p>
          {medium.map(item => (
            <div key={item.id} className="flex items-start gap-2 py-1.5">
              <div className="w-4 h-4 rounded border border-slate-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-400">{item.text}</span>
            </div>
          ))}
        </div>
      )}
      {done.length > 0 && (
        <p className="text-xs text-slate-600">{done.length} completed today</p>
      )}
      {actionItems.length === 0 && (
        <p className="text-sm text-slate-500">No action items. Tell Claude to add some.</p>
      )}
    </div>
  );
}
