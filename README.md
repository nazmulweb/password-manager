# BITS Workshop 1: Agentic AI Coding

A hands-on workshop exploring agentic AI coding workflows using OpenCode and modern AI-assisted development tools.

## Getting Started

See [instructions.md](instructions.md) for setup guide, prerequisites, and the project prompt.

## How to Run the Application

Since this project uses a Tauri desktop backend with Rust, you will need the Rust toolchain installed on your system.

**Prerequisites:**
1. Install Rust (`curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`)
2. Install Linux dependencies if you are on Linux/WSL (`sudo apt-get install -y libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev pkg-config libdbus-1-dev`)

**Start the App:**
Open your terminal and run the following commands:
```bash
cd password-manager
npm install
npm run tauri:dev
```
This will compile the Rust backend and automatically launch the password manager desktop window!
## Workshop Overview

- **Goal:** Build a secure, minimalist desktop password manager using Tauri
- **Tools:** OpenCode, AI-assisted workflows, agentic skills
- **Approach:** Learn how AI agents can scaffold, iterate, and refine real-world applications

## Skills & Plugins

This repo includes pre-configured agentic skills for planning, testing, code review, UI/UX design, and more. Explore the `.agents/` directory to see what's available.
