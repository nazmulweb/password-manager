# CLAUDE.md

This file provides guidance to AI agents when working with code in this repository.

## Project Overview

**BITS Workshop 1: Agentic AI Coding** - A password manager project being developed as part of an AI-assisted coding workshop. This is a **Tauri-based desktop application** built with React and TypeScript, designed to securely store and manage passwords with a minimalist UI.

The project is currently in the early scaffolding phase with minimal source code but a complete build configuration. It leverages agentic AI skills from Matt Pocock and others for planning, testing, and development workflows.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Tauri 2.0** | Desktop app framework (backend + Rust) |
| **React 18.3+** | Frontend UI library |
| **TypeScript 5.5+** | Type-safe JavaScript |
| **Vite 5.3+** | Frontend build tool |
| **Tailwind CSS 3.4+** | Utility-first CSS framework |
| **Radix UI** | Accessible component primitives |
| **Zustand** | State management |
| **Zod** | Runtime type validation |
| **@tauri-apps/api** | Tauri frontend bindings |
| **@tauri-apps/plugin-sql** | SQLite database integration |
| **@tauri-apps/plugin-store** | Configuration storage |
| **PostCSS & Autoprefixer** | CSS processing |
| **ESLint & Prettier** | Code quality and formatting |

---

## Commands

```bash
# Development
npm run dev              # Start Vite dev server (port 1420)
npm run tauri:dev        # Run Tauri dev mode with hot reload

# Build
npm run build            # TypeScript check + Vite production build
npm run tauri:build      # Create Tauri standalone application

# Code Quality
npm run lint             # ESLint for TypeScript/TSX files
npm run format           # Prettier formatting (TS, TSX, CSS, MD)

# Database (when implemented)
npm run db:generate      # Generate database migrations

# Preview
npm run preview          # Preview production build locally
```

---

## Project Structure

```
password-manager/
├── src/                     # Frontend source code
│   ├── tauri.conf.json     # Tauri configuration (required)
│   └── ...                 # React components (to be created)
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # Node-specific TypeScript config
├── vite.config.ts          # Vite bundler configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── .opencode/              # Opencode configuration (if any)
└── .agents/                # AI skill definitions
    ├── AGENT-template.md   # Template for generating this file
    ├── AGENTS.md           # This file (auto-generated)
    └── skills/             # Available AI skills (34 skills)
```

---

## Architecture

### Layered Architecture

This project follows a **layered frontend architecture** with Tauri providing the backend/desktop layer:

```
┌─────────────────────────────────────────────────────┐
│                  Tauri Backend                      │
│  - Rust API commands                                │
│  - Plugin integration (SQL, Store, Dialog, etc.)  │
│  - System-level operations                          │
└─────────────────────────────────────────────────────┘
                          ▲
                          │ Tauri Commands
                          │
┌─────────────────────────────────────────────────────┐
│              React Frontend (UI Layer)              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐ │
│  │  Components  │  │  Pages/Views │  │  Assets  │ │
│  │  (Radix UI)  │  │              │  │  CSS/JS  │ │
│  └──────────────┘  └──────────────┘  └──────────┘ │
└─────────────────────────────────────────────────────┘
                          ▲
                          │props/state
                          │
┌─────────────────────────────────────────────────────┐
│              State + Utilities                      │
│  - Zustand stores                                   │
│  - Zod schemas                                     │
│  - Validation & types                              │
└─────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Events** → React components (Radix UI primitives)
2. **Component State** → Zustand stores for global state
3. **Form Validation** → Zod schemas
4. **Backend Calls** → Tauri commands (TypeScript → Rust)
5. **Database** → SQLite via `@tauri-apps/plugin-sql`
6. **Persistence** → Tauri Store for settings/config

---

## Code Patterns

### TypeScript Conventions

- **Strict mode enabled**: All files use `strict: true`
- **Module resolution**: Use `@/*` path aliases pointing to `./src`
- **JSX**: React 18 with `react-jsx` transform (no import needed)
- **TypeScript target**: ES2020 with DOM libraries
- **Module system**: ESNext for Vite compatibility

### React Component Patterns

- **Component Library**: Radix UI primitives (accessibility-first)
- **Styling**: Tailwind CSS utility classes
- **State**: Zustand for全局 state management
- **Validation**: Zod schemas for type-safe validation
- **Icons**: Lucide React (pre-configured in package.json)

### File Organization (to be implemented)

- Components in `src/components/`
- Pages/views in `src/pages/` or `src/views/`
- Stores in `src/store/`
- Types/interfaces in `src/types/` or `src/lib/`

### Error Handling

- **Validation errors**: Zod error objects caught and displayed
- **Backend errors**: Tauri command `.catch()` handlers
- **Type errors**: TypeScript compile-time errors

---

## Testing

**Note**: Test framework not yet configured. Project is in initial scaffolding phase.

```bash
# When test framework is added, common patterns:
npm test              # Jest/Vitest tests
npm run test:watch    # Watch mode
npm run test:ci       # CI-friendly output
```

### Testing Skills Available

The `.agents/skills/` directory includes:
- `tdd` - Test-driven development with red-green-refactor
- `e2e-test` - End-to-end testing with Vercel Agent Browser CLI
- `diagnose` - Bug reproduction and debugging
- `review` - Code review with standards and spec checks

---

## Validation

Run these commands before committing:

```bash
# Type checking
npm run build         # Full TypeScript check + build

# Code quality
npm run lint          # ESLint checks

# Formatting (auto-fix)
npm run format        # Prettier formatting
```

---

## Configuration Files

| File | Purpose |
|------|---------|
| `tauri.conf.json` | Tauri app configuration (window settings, plugins, bundler) |
| `vite.config.ts` | Vite bundler settings (port 1420, path aliases) |
| `tsconfig.json` | TypeScript compiler options |
| `tailwind.config.js` | Tailwind CSS configuration with HSL variables |
| `package.json` | Dependencies, scripts, project metadata |

### Tauri Configuration Highlights

- **Development**: Vite dev server at `http://localhost:1420`
- **Prebuild command**: `npm run dev` (dev mode)
- **Prebuild command**: `npm run build` (production)
- **Window**: 1000x700px, non-resizable by default
- **Plugins**: SQL, Store, Opener, Clipboard, Dialog, Notification, OS

---

## Key Files

| File | Purpose |
|------|---------|
| `src/tauri.conf.json` | Tauri 2.0 configuration entry point |
| `package.json` | Project dependencies and scripts |
| `vite.config.ts` | Frontend build configuration |
| `tailwind.config.js` | Tailwind CSS with theme variables |
| `postcss.config.js` | PostCSS processing pipeline |
| `tsconfig.json` | TypeScript strict mode configuration |

---

## AI Skills & Workflows

The project includes **34+ agentic skills** for AI-assisted development:

| Skill | Purpose |
|-------|---------|
| `tdd` | Test-driven development (red-green-refactor) |
| `e2e-test` | End-to-end browser testing with Vercel CLI |
| `diagnose` | Bug analysis and debugging loop |
| `review` | Code review (standards + spec alignment) |
| `grill-me` | Stress-test plans/designs |
| `prototype` | Quick UI/state prototypes |
| `design-an-interface` | API/module design exploration |
| `tauri:dev` | Tauri development mode |
| `tauri:build` | Tauri production build |

All skills are located in `.agents/skills/` and follow [Matt Pocock's skill format](https://github.com/mattpocock/skills).

---

## Security Considerations

### In Scope
- ✅ Password encryption using `@noble/hashes` (crypto primitives)
- ✅ Secure storage via Tauri plugins
- ✅ Input validation with Zod
- ✅ Minimum password strength checks (`zxcvbn-ts`)

### Out of Scope (Future)
- ❌ Multi-user authentication
- ❌ Cloud sync
- ❌ Two-factor authentication
- ❌ Biometric authentication

---

## Development Workflow

1. **Start development**: `npm run tauri:dev` (runs frontend + Tauri)
2. **Develop UI**: Edit React components in `src/`
3. **Backend**: Rust commands in `src-tauri/` (auto-created by Tauri)
4. **Build**: `npm run tauri:build` produces standalone app
5. **Test**: Use available AI skills (`tdd`, `e2e-test`, `review`)

---

## Notes

- **Minimal source code**: This project is in initial scaffolding phase
- **Configuration-first**: All build tools configured, source code to be added
- **AI-assisted**: Built for agentic AI workflows (OpenCode, Claude Code)
- **Tauri 2.0**: Uses latest Tauri version with modern APIs
- **No server**: Pure desktop application (no web server needed)

### Current Status
- ✅ Build configuration complete (Tauri, Vite, TypeScript, Tailwind)
- ✅ AI skills installed (34 agentic skills)
- ❌ No source code yet (react components, Rust backend)
- ❌ No tests configured yet
