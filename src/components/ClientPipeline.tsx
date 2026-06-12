import { clients, PIPELINE_STAGES } from '../data/dashboard';

const STAGE_LABELS: Record<string, string> = {
  lead: 'Lead', contacted: 'Contacted', discovery: 'Discovery',
  proposal: 'Proposal', sow: 'SOW', active: 'Active', complete: 'Complete',
};

function stagePercent(stage: string) {
  const idx = PIPELINE_STAGES.indexOf(stage as typeof PIPELINE_STAGES[number]);
  return Math.round(((idx + 1) / PIPELINE_STAGES.length) * 100);
}

export function ClientPipeline() {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Client Pipeline
      </h2>
      {clients.length === 0 ? (
        <div className="py-4 text-center">
          <p className="text-sm text-slate-500">No clients yet.</p>
          <p className="text-xs text-slate-600 mt-1">Run /outreach to send your first proposal.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {clients.map((client, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-200 font-medium">{client.name}</span>
                <span className="text-slate-400">{STAGE_LABELS[client.stage]}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div
                  className="bg-indigo-500 h-1.5 rounded-full transition-all"
                  style={{ width: `${stagePercent(client.stage)}%` }}
                />
              </div>
              <p className="text-xs text-slate-600 mt-1">Last contact: {client.lastContact}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
