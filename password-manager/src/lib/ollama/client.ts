import { invoke } from '@tauri-apps/api/core';

export interface OllamaConfig {
  host: string;
  model: string;
  enabled: boolean;
}

export const testConnection = async (host: string): Promise<boolean> => {
  try {
    return await invoke<boolean>('test_ollama_connection', { host });
  } catch (e) {
    console.error("Connection failed", e);
    return false;
  }
};

export const listModels = async (host: string): Promise<string[]> => {
  try {
    return await invoke<string[]>('list_ollama_models', { host });
  } catch (e) {
    console.error("Failed to list models", e);
    return [];
  }
};

export const generatePassword = async (host: string, model: string, prompt: string): Promise<string> => {
  try {
    return await invoke<string>('generate_password', { host, model, prompt });
  } catch (e) {
    console.error("Failed to generate password", e);
    throw e;
  }
};
