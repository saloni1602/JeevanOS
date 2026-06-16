# 🌐 JeevanOS: National Social Infrastructure Platform

> **AI That Ensures No Citizen Is Left Behind.**  
> *Predicting vulnerability. Unlocking opportunities. Transforming lives.*

JeevanOS is a high-fidelity social intelligence command hub built on top of Next.js and Tailwind CSS. It provides government officers, NGOs, healthcare workers, school administrators, and employers with the secure analytical tools needed to index, analyze, and simulate policy interventions for citizens—especially rural and migrant workers.

---

## 🚀 Key Highlights & Core Features

### 1. 🛡️ Role-Based Access Control (RBAC) & Data Isolation
The platform features an enterprise-grade role-based gateway with 6 administrative clearance levels:
*   **Government Officer (Level 4 Clearance)**: Access to national analytics, audit logs, and geospatial district risk heatmaps.
*   **NGO Worker (Level 3 Clearance)**: Regional onboarding registers, impact tracking, and case management.
*   **School Administrator (Level 2 Clearance)**: School attendance tracker, education retention metrics, and local scholarships.
*   **Healthcare Worker (Level 2 Clearance)**: Clinic registries, health index tracking, and Ayushman Bharat card enrollment.
*   **Employer (Level 2 Clearance)**: Industry recruitment pools, skill matching, and worker trust index lookup.
*   **Citizen / New User (Level 1 Clearance)**: Personal secure profiles, scheme applications, and Trust Passport checks.

> [!IMPORTANT]
> **Dynamic Isolation**: Switching roles dynamically filters all dashboard records, metrics, and search queries (e.g., School Admin sees only student metrics, Clinic Staff sees patient records). Unauthorized roles (like Citizens trying to access the Risk Map) are blocked by a custom `403 Forbidden` secure gateway page.

---

### 2. 🧠 FuturePath AI™ Simulator (What-If Policy Analytics)
Allows caseworkers to test the impact of social policy interventions before deploying resources:
*   **Projections Timeline**: Simulates 12-month projections across key milestones (Months 1, 3, 6, and 12).
*   **Policy Sandbox**: Toggle interventions like *Skill Certification*, *Welfare Auto-Enrollment*, *Micro-Finance Access*, and *Mentorship Support*.
*   **Dynamic Outcomes**: Live updates to Economic Stability, Health Score, and School Retention confidence indices.

---

### 3. 🗺️ Geospatial District Risk Maps
*   Interactive geographic heatmaps showing regional vulnerability indexes across **Bihar**, **Uttar Pradesh**, **Gujarat**, **Rajasthan**, **Karnataka**, **Tamil Nadu**, and more.
*   Filters for **Poverty**, **Employment**, **Education**, **Health**, and **Migration** risk layers.

---

### 4. 🎙️ AI Multilingual Voice Portal
An interactive voice-onboarding assistant designed to accommodate illiterate or rural beneficiaries.
*   Real-time transcription simulation.
*   Multi-lingual support (Hindi, Maithili, Gujarati, Tamil, etc.).
*   Automatic entity extraction (extracts age, location, and skills from natural speech to generate profiles).

---

### 5. 🔍 Explainable AI & Trust Passport V2
*   **Trust & Risk Breakdowns**: Transparently shows the exact mathematical weights contributing to a citizen's risk score (e.g., Income Volatility, No Certification) and trust score (e.g., Aadhaar verified, bank linked).
*   **Immutable Audit Ledger**: Logs administrative actions (e.g., `GATEWAY_AUTH`, `SIMULATE_RUN`) with high-precision timestamps.

---

## 🛠️ Tech Stack & Architecture

JeevanOS uses a modern, high-performance web stack:
*   **Framework**: Next.js 16.2 (App Router & Route Groups)
*   **UI Core**: React 19
*   **Styling**: Tailwind CSS v4 & custom glassmorphism layers
*   **Animations**: Framer Motion (for smooth layout transitions and modals)
*   **Data Visualization**: Recharts
*   **Icons**: Lucide React
*   **Database Engine**: Procedural generator inside `src/lib/db.ts` that spawns a relational memory-based index of **10,000 citizens** representing real-world demographics.

---

## 📁 Directory Structure

```text
├── src/
│   ├── app/
│   │   ├── (console)/             # Route Group for secure dashboard space
│   │   │   ├── dashboard/         # Main analytics page
│   │   │   ├── future-path/       # FuturePath AI™ Simulator sandbox
│   │   │   ├── map/               # Geospatial District Risk Map
│   │   │   ├── profile/           # Citizen DNA Portfolios & Trust Passport
│   │   │   ├── voice/             # AI Voice Onboarding Portal
│   │   │   └── layout.tsx         # Gateways, session timeouts, and audit ledger
│   │   ├── layout.tsx             # Root Layout
│   │   ├── globals.css            # Custom CSS and Tailwind configurations
│   │   └── page.tsx               # Main Landing Page / Secure Gate portal
│   ├── components/
│   │   ├── Sidebar.tsx            # Left console navigation with active toggles
│   │   └── JudgeWalkthrough.tsx   # Interactive presentation overlay
│   └── lib/
│       └── db.ts                  # Mock Database, state hooks, and procedural generator
├── public/                        # Static assets
└── package.json                   # Configurations and scripts
```

---

## 👨‍⚖️ Guided Presentation (Judge Mode)

To present the app, use the **Judge Walkthrough Overlay** pinned to the header/footer of the console. It guides you step-by-step:
1.  **RBAC Gateway**: Log in as a Government Officer and view national statistics.
2.  **Data Isolation (School)**: Switch to School Admin; watch data isolate to Darbhanga Secondary School.
3.  **Data Isolation (Health)**: Switch to Healthcare Worker; watch data isolate to Delhi Primary Clinic.
4.  **Explainable AI**: Inspect Ramesh Kumar's Citizen DNA report and see trust/risk weights.
5.  **FuturePath Projections**: Launch the simulator to see Ramesh's baseline timeline.
6.  **What-If Simulation**: Toggle *Skill Certification* and watch the Month 12 economic confidence index surge.
7.  **District Risk Map & 403**: Review risk heatmaps, then toggle the *Citizen* role to trigger a secure 403 block.

---

## ⚙️ Getting Started & Local Development

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed.

### 2. Installation
Clone the repository, navigate to the directory, and install dependencies:
```bash
npm install
```

### 3. Run Development Server
Start the local Next.js development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
Generate the optimized production bundle:
```bash
npm run build
```

---

*Authored by the Citizen Security Network. Authorized Agents Only.*
