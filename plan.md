# Implementation Plan: Narcotics Detection Companion App

A professional mobile-first web application for law enforcement and border security, designed to interface with a portable drug-scanning device.

## Scope Summary
- **Authentication:** Secure login with role-based access and license key/token redemption.
- **Dashboard:** Real-time status indicators (Scanner, Battery, Network, Sync) and recent scan activity.
- **Scanner Interface:** Bluetooth/USB simulation, initiating scans, and displaying detailed results (substance, confidence, metadata).
- **Data Management:** Local-first architecture (localStorage) with simulated cloud synchronization, scan history, and audit logs.
- **Special Features:** USSD alert simulation, GPS coordinate simulation, and tamper detection UI.
- **UI/UX:** Dark professional theme, high-contrast indicators, large touch-friendly buttons for field use.

## Non-Goals
- Real Bluetooth Low Energy (BLE) or USB hardware integration (Web Bluetooth API is limited and hardware-dependent; will use a robust hardware simulator).
- Real USSD integration (will simulate the workflow).
- Real server-side backend (local simulation only as per session constraints).

## Assumptions & Open Questions
- **Assumption:** The app will be built as a Mobile-First Responsive Web App (PWA style).
- **Security:** "Encrypted storage" will be simulated via base64 or a simple library-based obfuscation since full client-side encryption without a secure enclave is limited.

## Affected Areas
- **Frontend:** All UI components, state management for "device connection", and scan records.
- **Data:** `localStorage` for scan history, audit logs, and user sessions.
- **Assets:** Lucide icons for professional status indicators.

## Ordered Phases

### Phase 1: Foundation & Theme
- Set up a professional dark theme using Tailwind/CSS variables.
- Implement core layout with status bar (Battery, Connectivity, Sync).
- **Owner:** frontend_engineer

### Phase 2: Authentication & License
- Build Login page with role selection.
- Build License Token redemption page.
- Implement basic session management (local).
- **Owner:** frontend_engineer

### Phase 3: Hardware Simulator & Dashboard
- Create a `useScanner` hook to simulate BLE/USB connection states.
- Build the main Dashboard with connection controls and health metrics.
- **Owner:** frontend_engineer

### Phase 4: Scanning & History
- Build the "New Scan" interface with progress indicators.
- Create the "Scan Result" view (substance details, confidence, GPS).
- Implement the "Scan History" list with filtering.
- **Owner:** frontend_engineer

### Phase 5: Security & Alerts
- Implement "Audit Log" viewer.
- Build the USSD alert workflow simulation.
- Add "Tamper Detection" visual alerts and data integrity checks.
- **Owner:** quick_fix_engineer

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Initial UI shell, theme, and authentication.
2. frontend_engineer — Hardware simulation, dashboard, and scanning workflow.
3. quick_fix_engineer — USSD alerts, audit logs, and final UI polishing.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Create a high-fidelity dark-themed UI. Use `@/components/ui` for professional inputs/cards. Implement a robust `useScanner` hook that manages a mock connection (Disconnected, Connecting, Connected) and mock scanning states.
- **Files:** `src/App.tsx`, `src/hooks/useScanner.ts`, `src/components/Dashboard.tsx`, `src/components/Scanner.tsx`, `src/components/Auth.tsx`
- **Depends on:** none
- **Acceptance criteria:** App opens to a login screen, allows "connection" to a virtual scanner, and displays mock scan results with GPS and timestamps.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** Add the USSD alert simulation (a modal/overlay showing network signaling). Implement an Audit Log view under settings. Ensure all text and icons follow law enforcement terminology (e.g., "Chain of Custody", "Operator ID").
- **Files:** `src/components/Settings.tsx`, `src/components/AuditLogs.tsx`, `src/components/AlertSystem.tsx`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** Working USSD simulation and visible audit trail of all "scans" performed in the session.
