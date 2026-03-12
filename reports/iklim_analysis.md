# Architecture Analysis: İklim Monorepo

## Project Overview
**Project Path:** `C:\Projeler\iklim`
**Description:** A complex educational/diagnostic system involving a Python-based AI evaluator, an Encore (TypeScript) backend, and a Next.js frontend with mobile capabilities via Capacitor.

---

## 🏛️ Decision Matrix by Pillar

### 1. Infrastructure (Foundational)
| Decision Node | Selected Option | Importance | Notes |
| :--- | :--- | :--- | :--- |
| **Workspace Layout** | `monorepo-distributed` | Core | Uses a monorepo structure with `frontend`, `backend`, and `evaluator` services. |
| **Monorepo Orchestration** | `null` | Standard | No explicit tool like Turborepo/Nx seen in root `package.json`, managed via custom scripts. |
| **Env Management** | `env-switch-script` | Detail | Uses `setup.bat` and `.env` files across different service folders. |

### 2. Frontend (Client Capability)
| Decision Node | Selected Option | Importance | Notes |
| :--- | :--- | :--- | :--- |
| **Core Framework** | `nextjs` | Core | Version 15.5.7 with Turbopack enabled. |
| **Mobile Strategy** | `capacitor` | Core | Integration with Android and iOS via Capacitor. |
| **Next.js Router** | `app-router` | Standard | Project structure follows the `app/` directory pattern. |
| **I18n Strategy** | `custom-context-i18n` | Standard | Uses a custom React Context implementation for multi-language support. |
| **Server State** | `tanstack-query` | Standard | Likely used via Supabase hooks or direct integration (Supabase-js found). |
| **Data Viz Library** | `recharts` | Detail | Used for student performance visualization. |
| **Icon Library** | `phosphor-icons` | Detail | Primary icon set used in UI. |
| **Content Rendering** | `react-markdown` | Detail | For dynamic feedback and evaluation text. |
| **Client-Side Export** | `browser-native-gen` | Detail | Uses `xlsx` and `jszip` to generate reports directly in the browser. |
| **UI Feedback** | `sonner` | Detail | Mentioned in dependencies. |

### 3. Backend (Logic & Security)
| Decision Node | Selected Option | Importance | Notes |
| :--- | :--- | :--- | :--- |
| **Cloud Framework** | `Encore.dev` | Core | Backend is built using Encore for type-safe cloud infrastructure. |
| **Database Access** | `baas-direct-access` | Standard | Direct usage of `@supabase/supabase-js`. |
| **Logic Execution** | `application-layer-heavy` | Standard | Domain logic resides in TypeScript (Backend) and Python (Evaluator) services. |
| **Polyglot Comm** | `secure-rest-bridge` | Standard | Communication between Encore and Python Worker via REST API. |
| **Access Control** | `rls-heavy-auth` | Standard | Leverages Supabase RLS policies for data security. |
| **Identity Mapping** | `direct-external-id` | Standard | Uses Supabase User IDs directly across the system. |

### 4. Intelligence (AI & Data)
| Decision Node | Selected Option | Importance | Notes |
| :--- | :--- | :--- | :--- |
| **LLM Orchestration** | `rule-based-fallback` | Standard | High-stakes evaluation first runs local regex/knowledge checks, then LLM. |
| **Worker Pattern** | `poll-based-claim` | Standard | Python workers poll the batch endpoint to claim jobs. |
| **Advanced Metrics** | `predictive-trend-alignment`| Detail | Measures student alignment and stability using statistical models. |

### 5. Developer Experience (Productivity)
| Decision Node | Selected Option | Importance | Notes |
| :--- | :--- | :--- | :--- |
| **Operating System** | `windows-pwsh` | Standard | Development scripts include `.bat` files for Windows support. |
| **Git Workflow** | `github-pr-trunk` | Standard | Typical PR-based workflow assumed from repo structure. |
| **Primary IDE** | `vscode` | Standard | Project contains `.vscode` settings. |

---

## 🚩 Summary & Observations
- **High Complexity:** The project successfully bridges three different ecosystems (Encore/TS, Python/AI, Next.js/Web).
- **Cost Efficiency:** The "Rule-based + LLM Fallback" and "Auto-shutdown Workers" show a strong focus on operational cost management.
- **Local-First Reporting:** Generating heavy ZIP/Excel files on the frontend instead of the server is a major architectural plus for scalability.
