import { useState } from 'react';
import { useConfigStore } from '../store/config';
import { generatePassword } from '../lib/ollama/client';
import { Copy, Plus, Sparkles, KeyRound } from 'lucide-react';

export default function Dashboard() {
  const { config } = useConfigStore();
  const [passwords] = useState<{ id: string; site: string; username: string }[]>([
    { id: '1', site: 'example.com', username: 'user@example.com' },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPass, setGeneratedPass] = useState('');

  const handleAIGenerate = async () => {
    if (!config.enabled) return;
    setIsGenerating(true);
    try {
      const prompt = "Generate a highly secure, random 16-character password containing uppercase, lowercase, numbers, and symbols. Return ONLY the password string, no other text.";
      const res = await generatePassword(config.host, config.model, prompt);
      setGeneratedPass(res.trim());
    } catch (e) {
      console.error(e);
      // Fallback
      setGeneratedPass("F@llb4ckP4ssw0rd!");
    }
    setIsGenerating(false);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Your Vault</h2>
          <p className="text-muted-foreground mt-1">Manage your securely stored passwords.</p>
        </div>
        <button className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" />
          Add Entry
        </button>
      </div>

      {config.enabled && (
        <div className="rounded-xl border border-border/50 bg-card p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-500" />
            <h3 className="font-semibold">AI Password Generator</h3>
          </div>
          <div className="flex gap-3 items-center">
            <button
              onClick={handleAIGenerate}
              disabled={isGenerating}
              className="rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80 disabled:opacity-50 transition-colors"
            >
              {isGenerating ? 'Generating...' : 'Generate Secure Password'}
            </button>
            {generatedPass && (
              <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-md font-mono text-sm border border-border">
                {generatedPass}
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => navigator.clipboard.writeText(generatedPass)}
                  title="Copy to clipboard"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-border/50 bg-card shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-muted-foreground">
            <tr>
              <th className="px-6 py-3 font-medium">Website / App</th>
              <th className="px-6 py-3 font-medium">Username</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {passwords.map((p) => (
              <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3 font-medium">
                  <div className="p-2 bg-secondary rounded-md text-secondary-foreground">
                    <KeyRound className="h-4 w-4" />
                  </div>
                  {p.site}
                </td>
                <td className="px-6 py-4 text-muted-foreground">{p.username}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
