# Project Architecture Report: Everydle

This document analyzes the **Everydle** project against the standard Decision Catalog.

## 🏗️ Core Foundational Choices
*The pillars of the project. Changing these requires a rebuild.*

| Category | Decision Node | Selected Option | Evidence / Source |
| :--- | :--- | :--- | :--- |
| **Frontend** | Core Build Tool | `nextjs` | `next.config.js` |
| **Backend** | Backend Cloud Framework | `encore` | `encore.service.ts` |
| **Auth** | Authentication Strategy | `managed-provider` (Firebase) | `auth.ts` |
| **Infrastructure** | Workspace Layout | `monorepo-distributed` | Project directories |
| **Platform** | Cross-Platform Mobile | `capacitor` | `capacitor.config.ts` |

---

## 🏛️ Standard Architectural Patterns
*The blueprint of the implementation. Defines how features are built.*

| Category | Decision Node | Selected Option | Evidence / Source |
| :--- | :--- | :--- | :--- |
| **Frontend** | Routing System | `app-router` | `frontend/app` structure |
| **Backend** | Business Logic Execution | `database-layer-heavy` | Extensive `supabase.rpc()` |
| **Data Layer** | Database Access Pattern | `hybrid-rpc-sdk` | `supabase.ts`, `user.ts` |
| **Data Layer** | Real-time Data Sync Engine | `convex` | `ConvexClientProvider.tsx` |
| **Data Layer** | Server State Management | `hybrid-sync-query` | Convex + TanStack Query |
| **Auth** | Identity Mapping Strategy | `internal-uuid-mapping` | Firebase UID to UUID |
| **Infrastructure** | Monorepo Orchestration | `turborepo` | `turbo.json` |
| **Security** | Access Control Paradigm | `resource-ownership-validation`| `validateUserAccess()` |

---

## 🎨 Implementation & Specific Details
*Tooling and UX enhancements. Can be swapped with lower effort.*

| Category | Decision Node | Selected Option | Evidence / Source |
| :--- | :--- | :--- | :--- |
| **Analytics** | Product Analytics Strategy | `google-analytics` + `posthog` | `layout.tsx` |
| **Frontend** | Component Granularity | `local-helpers` | `page.tsx` helpers |
| **Frontend** | Routing Error Strategy | `hierarchical-error-loading` | `error.tsx` boundaries |
| **Frontend** | Shared Resource Strategy | `pure-app-dir` | Externalized lib/components |
| **Business** | In-App Monetization | `revenuecat-capacitor` | `revenuecat.ts` |
| **Infrastructure** | Env Management Automation | `env-switch-script` | `switch-env.ts` |
| **Infrastructure** | Remote Maintenance | `maintenance-guard-component`| `MaintenanceGuard.tsx` |
| **Platform** | Mobile OTA Strategy | `managed-ota` | `Capgo` integration |
| **UI Experience** | Animation Motion Engine | `framer-motion` | `package.json` |
| **UI Experience** | UI Feedback & Notifications | `react-hot-toast` | `Toaster` in layout |

---

## 🔍 Deep Dive Analysis

### 1. The "Database-as-an-Engine" Pattern
Everydle utilizes a **Database Layer Heavy** approach. Instead of writing complex business logic in the Node/Go layer, it leverages **PostgreSQL Stored Procedures (RPC)**. 
*   **Benefit:** Zero-latency between logic and data, perfect for high-speed game transactions.
*   **Implementation:** Found in `backend/user/user.ts` calling `supabase.rpc()`.

### 2. Hybrid Persistence & Real-time
The project combines **Supabase** (for heavy relational data) with **Convex** (for real-time state synchronization).
*   **Benefit:** Relational integrity for user profiles and high-speed reactive updates for game boards.
*   **Implementation:** `ConvexClientProvider` in `RootLayout`.

### 3. Identity Decoupling
Authentication is managed via Firebase, but Everydle maintains its own internal identity system mapping external tokens to internal UUIDs.

### 4. Enterprise-Grade Delivery
The project uses **Turborepo** for workspace management and **Capgo** for Over-The-Air updates, ensuring high delivery speed.
