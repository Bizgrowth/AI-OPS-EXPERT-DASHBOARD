import { Header } from './components/Header';
import { ActionItems } from './components/ActionItems';
import { ClientPipeline } from './components/ClientPipeline';
import { McpConnections } from './components/McpConnections';
import { ActiveProjects } from './components/ActiveProjects';
import { SkillsLibrary } from './components/SkillsLibrary';
import { SystemHealth } from './components/SystemHealth';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <ActionItems />
          <ClientPipeline />
          <McpConnections />
        </div>
        <div className="mb-4">
          <ActiveProjects />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SkillsLibrary />
          <SystemHealth />
        </div>
      </main>
    </div>
  );
}

export default App;
