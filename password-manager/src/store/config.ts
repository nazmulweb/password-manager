import { create } from 'zustand';
import { OllamaConfig } from '../lib/ollama/client';
import { load } from '@tauri-apps/plugin-store';

interface ConfigState {
  config: OllamaConfig;
  setConfig: (config: Partial<OllamaConfig>) => void;
  loadConfig: () => Promise<void>;
  saveConfig: () => Promise<void>;
}

const DEFAULT_CONFIG: OllamaConfig = {
  host: 'http://localhost:11434',
  model: 'llama3:8b',
  enabled: true,
};

export const useConfigStore = create<ConfigState>((set, get) => ({
  config: DEFAULT_CONFIG,
  setConfig: (newConfig) => set((state) => ({ config: { ...state.config, ...newConfig } })),
  loadConfig: async () => {
    try {
      const store = await load('config.json', { autoSave: false, defaults: { ollamaConfig: DEFAULT_CONFIG } });
      const savedConfig = await store.get<OllamaConfig>('ollamaConfig');
      if (savedConfig) {
        set({ config: savedConfig });
      }
    } catch (e) {
      console.error('Failed to load config', e);
    }
  },
  saveConfig: async () => {
    try {
      const store = await load('config.json', { autoSave: true, defaults: { ollamaConfig: DEFAULT_CONFIG } });
      await store.set('ollamaConfig', get().config);
      await store.save();
    } catch (e) {
      console.error('Failed to save config', e);
    }
  },
}));
