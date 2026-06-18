import { useEffect } from 'react';
import { useAppStore } from './store/app';
import { useConfigStore } from './store/config';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import { LayoutDashboard, Settings as SettingsIcon, LogOut, ShieldCheck } from 'lucide-react';

export default function App() {
  const { currentView, isAuthenticated, setView, setAuthenticated } = useAppStore();
  const { loadConfig } = useConfigStore();

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
        <Auth />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-border/50 bg-card flex flex-col">
        <div className="flex h-16 items-center gap-3 px-6 border-b border-border/50">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <ShieldCheck className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg tracking-tight">PassManager</span>
        </div>
        
        <nav className="flex-1 space-y-1 p-4">
          <button
            onClick={() => setView('dashboard')}
            className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              currentView === 'dashboard'
                ? 'bg-secondary text-secondary-foreground'
                : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            Vault
          </button>
          <button
            onClick={() => setView('settings')}
            className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              currentView === 'settings'
                ? 'bg-secondary text-secondary-foreground'
                : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
            }`}
          >
            <SettingsIcon className="h-4 w-4" />
            AI Settings
          </button>
        </nav>

        <div className="p-4 border-t border-border/50">
          <button
            onClick={() => setAuthenticated(false)}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Lock Vault
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background/50">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'settings' && <Settings />}
      </main>
    </div>
  );
}
