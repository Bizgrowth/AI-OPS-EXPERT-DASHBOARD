import { mcpConnections } from '../data/dashboard';
import { clsx } from 'clsx';

const STATUS_DOT: Record<string, string> = {
  connected: 'bg-green-500',
  configured: 'bg-yellow-500',
  error: 'bg-red-500',
};

export function McpConnections() {
  const connected = mcpConnections.filter(m => m.status === 'connected').length;

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          MCP Connections
        </h2>
        <span className="text-xs text-green-400">{connected} active</span>
      </div>
      <div className="space-y-2">
        {mcpConnections.map((mcp, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={clsx('w-2 h-2 rounded-full flex-shrink-0', STATUS_DOT[mcp.status])} />
            <span className="text-sm text-slate-300 flex-1">{mcp.name}</span>
            <span className="text-xs text-slate-600 text-right hidden sm:block">{mcp.purpose}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
