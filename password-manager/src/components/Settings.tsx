import { useEffect, useState } from 'react';
import { useConfigStore } from '../store/config';
import { testConnection, listModels } from '../lib/ollama/client';
import { Save, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';

export default function Settings() {
  const { config, setConfig, saveConfig } = useConfigStore();
  const [host, setHost] = useState(config.host);
  const [model, setModel] = useState(config.model);
  const [enabled, setEnabled] = useState(config.enabled);
  
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null);
  const [availableModels, setAvailableModels] = useState<string[]>([]);

  useEffect(() => {
    fetchModels();
  }, [host]);

  const fetchModels = async () => {
    try {
      const models = await listModels(host);
      setAvailableModels(models);
      if (models.length > 0 && !models.includes(model)) {
        setModel(models[0]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    const success = await testConnection(host);
    setTestResult(success ? 'success' : 'error');
    setIsTesting(false);
    if (success) {
      fetchModels();
    }
  };

  const handleSave = async () => {
    setConfig({ host, model, enabled });
    await saveConfig();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">AI Settings (Ollama)</h2>
        <p className="text-muted-foreground mt-1">
          Configure local AI integration for intelligent password generation and analysis.
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-border/50 bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <label className="text-base font-semibold">Enable AI Features</label>
            <p className="text-sm text-muted-foreground">
              Use local inference to power application features.
            </p>
          </div>
          <button
            type="button"
            className={`${
              enabled ? 'bg-primary' : 'bg-muted'
            } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
            role="switch"
            aria-checked={enabled}
            onClick={() => setEnabled(!enabled)}
          >
            <span
              aria-hidden="true"
              className={`${
                enabled ? 'translate-x-5' : 'translate-x-0'
              } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition duration-200 ease-in-out`}
            />
          </button>
        </div>

        <div className="h-px w-full bg-border" />

        <div className="grid gap-6">
          <div className="grid gap-3">
            <label htmlFor="host" className="text-sm font-medium">
              Ollama Host URL
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                id="host"
                value={host}
                onChange={(e) => setHost(e.target.value)}
                disabled={!enabled}
                className="block w-full rounded-md border-0 py-2 px-3 text-foreground shadow-sm ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-background disabled:opacity-50"
                placeholder="http://localhost:11434"
              />
              <button
                onClick={handleTestConnection}
                disabled={!enabled || isTesting}
                className="flex items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground shadow-sm hover:bg-secondary/80 disabled:opacity-50 transition-colors"
              >
                {isTesting ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  'Test'
                )}
              </button>
            </div>
            {testResult && (
              <div className={`flex items-center gap-2 text-sm ${testResult === 'success' ? 'text-green-500' : 'text-destructive'}`}>
                {testResult === 'success' ? (
                  <><CheckCircle2 className="h-4 w-4" /> Connection successful</>
                ) : (
                  <><XCircle className="h-4 w-4" /> Connection failed</>
                )}
              </div>
            )}
          </div>

          <div className="grid gap-3">
            <label htmlFor="model" className="text-sm font-medium">
              Default Model
            </label>
            <select
              id="model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={!enabled || availableModels.length === 0}
              className="block w-full rounded-md border-0 py-2 pl-3 pr-10 text-foreground shadow-sm ring-1 ring-inset ring-border focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 bg-background disabled:opacity-50"
            >
              {availableModels.length > 0 ? (
                availableModels.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))
              ) : (
                <option value={model}>{model}</option>
              )}
            </select>
            {availableModels.length === 0 && enabled && (
              <p className="text-xs text-muted-foreground">Test connection to fetch available models.</p>
            )}
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={handleSave}
            className="flex items-center justify-center gap-2 w-full rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-all active:scale-[0.98]"
          >
            <Save className="h-4 w-4" />
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
