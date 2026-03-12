# Project Architecture Report: Everydle

This document analyzes the **Everydle** project against the standard Decision Catalog defined in the system.

## 📊 Complete Architectural Fingerprint (24/24 Decision Nodes)

| Category | Decision Node | Selected Option | Evidence / Source |
| :--- | :--- | :--- | :--- |
| **Analytics** | Product Analytics Strategy | `google-analytics` + `posthog` | `layout.tsx`, `package.json` |
| **Auth** | Authentication Strategy | `managed-provider` (Firebase) | `auth.ts`, `AuthProvider.tsx` |
| **Auth** | Identity Mapping Strategy | `internal-uuid-mapping` | `auth.ts` -> Firebase UID to UUID |
| **Backend** | Backend Cloud Framework | `encore` | `encore.service.ts` |
| **Backend** | Business Logic Execution | `database-layer-heavy` | Heavy use of `supabase.rpc()` |
| **Business** | In-App Monetization | `revenuecat-capacitor` | `package.json`, `revenuecat.ts` |
| **Data Layer** | Database Access Pattern | `hybrid-rpc-sdk` | `supabase.ts`, `user.ts` |
| **Data Layer** | Offline Capability Strategy | `local-first-manager` | `offlineManager.ts` |
| **Data Layer** | Real-time Data Sync Engine | `convex` | `ConvexClientProvider.tsx` |
| **Data Layer** | Server State Management | `hybrid-sync-query` | Convex + TanStack Query |
| **Frontend** | Component Granularity | `local-helpers` | `page.tsx` helper functions |
| **Frontend** | Core Build Tool | `nextjs` | `package.json` |
| **Frontend** | Routing System | `app-router` | `frontend/app` structure |
| **Frontend** | Routing Error Strategy | `hierarchical-error-loading` | `error.tsx` boundaries |
| **Frontend** | Shared Resource Strategy | `pure-app-dir` | Lib/Components outside `app/` |
| **Infrastructure** | Env Management Automation | `env-switch-script` | `switch-env.ts` |
| **Infrastructure** | Remote Maintenance | `maintenance-guard-component`| `MaintenanceGuard.tsx` |
| **Infrastructure** | Monorepo Orchestration | `turborepo` | `turbo.json` |
| **Infrastructure** | Workspace Layout | `monorepo-distributed` | Multi-service directories |
| **Platform** | Cross-Platform Mobile | `capacitor` | `capacitor.config.ts` |
| **Platform** | Mobile OTA Strategy | `managed-ota` | `Capgo` integration |
| **Security** | Access Control Paradigm | `resource-ownership-validation`| `validateUserAccess()` |
| **UI Exp** | Animation Motion Engine | `framer-motion` | `package.json` |
| **UI Exp** | UI Feedback & Notifications | `react-hot-toast` | `Toaster` in layout |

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
Authentication is managed via Firebase, but Everydle maintains its own internal identity system.
*   **Logic:** External tokens are mapped to internal UUIDs during the `authHandler` phase in Encore.
*   **Safety:** The `validateUserAccess` helper ensures cross-user data manipulation is impossible.

### 4. Enterprise-Grade Delivery
The project is built for scale with **Turborepo** managing the monorepo tasks and **Capgo** handling over-the-air updates for the mobile app, bypassing store review delays.

---

## 🛠 Suggestions for New Decision Nodes (Discovered in Everydle)
*   **Real-time Provider:** Convex vs. WebSockets.
*   **Payment Gateway:** RevenueCat vs. Custom StoreKit.
*   **Deployment Pipeline:** Encore Managed vs. Vercel/Self-hosted.
