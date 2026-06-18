use tauri::{command, State};
use tauri_plugin_store::StoreExt;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone)]
pub struct OllamaConfig {
    host: String,
    model: String,
    enabled: bool,
}

#[command]
pub async fn test_ollama_connection(host: String) -> Result<bool, String> {
    let client = reqwest::Client::new();
    let url = format!("{}/api/tags", host);
    
    match client.get(&url).send().await {
        Ok(response) => {
            if response.status().is_success() {
                Ok(true)
            } else {
                Err(format!("Server responded with status: {}", response.status()))
            }
        },
        Err(e) => Err(e.to_string()),
    }
}

#[command]
pub async fn list_ollama_models(host: String) -> Result<Vec<String>, String> {
    let client = reqwest::Client::new();
    let url = format!("{}/api/tags", host);
    
    match client.get(&url).send().await {
        Ok(response) => {
            if response.status().is_success() {
                if let Ok(json) = response.json::<serde_json::Value>().await {
                    let mut models = Vec::new();
                    if let Some(models_arr) = json["models"].as_array() {
                        for m in models_arr {
                            if let Some(name) = m["name"].as_str() {
                                models.push(name.to_string());
                            }
                        }
                    }
                    Ok(models)
                } else {
                    Err("Failed to parse response".to_string())
                }
            } else {
                Err(format!("Server responded with status: {}", response.status()))
            }
        },
        Err(e) => Err(e.to_string()),
    }
}

#[command]
pub async fn generate_password(host: String, model: String, prompt: String) -> Result<String, String> {
    let client = reqwest::Client::new();
    let url = format!("{}/api/generate", host);
    
    let body = serde_json::json!({
        "model": model,
        "prompt": prompt,
        "stream": false
    });

    match client.post(&url).json(&body).send().await {
        Ok(response) => {
            if response.status().is_success() {
                if let Ok(json) = response.json::<serde_json::Value>().await {
                    if let Some(res) = json["response"].as_str() {
                        Ok(res.to_string())
                    } else {
                        Err("Invalid response format".to_string())
                    }
                } else {
                    Err("Failed to parse response".to_string())
                }
            } else {
                Err(format!("Server responded with status: {}", response.status()))
            }
        },
        Err(e) => Err(e.to_string()),
    }
}
