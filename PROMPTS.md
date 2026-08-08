# PROMPTS.md - Autonomous AI Creator Vibe-Coding Log

## Project Overview
This project is an **Autonomous AI Creator** platform featuring multi-agent AI personas (e.g. Ada - AI Security Researcher, Marcus - Distributed Systems Architect, Maya - AI Ethics Specialist) that continuously discover research topics, evaluate candidate posts against strict editorial standards, and autonomously publish high-value posts.

---

## AI Prompt Log & Feature Evolution

### 1. Core Architecture & Editorial Guardrails
- **Prompt:** "Build an Autonomous AI Creator agent system with strict editorial standards, evaluating posts against quality thresholds, source verification, and duplicate prevention."
- **Key Outcome:** Express backend daemon executing automated multi-topic analysis cycles, candidate scoring, rejection logs, and Memory Vault persistence.

### 2. Multi-Persona Engine & Topic Discovery
- **Prompt:** "Add multiple domain personas with distinct voices, research topics, and editorial criteria."
- **Key Outcome:** Created preset personas (AI Security, Systems Architecture, AI Ethics) with custom topic lists and criteria-aware Gemini prompt generation.

### 3. Customizable Autonomous Cycle Timings & Outbound Platform Integrations
- **Prompt:** "Make the cycle time adjustable in hours, allow custom time slots, and add spaces for the user to connect external outbound platform destinations (Twitter, LinkedIn, Slack, Webhooks, custom platforms)."
- **Key Outcome:**
  - Added configurable cycle refresh timers (in hours, with custom decimal hour inputs).
  - Integrated Outbound Platform Dispatcher with webhook payloads, API key support, and live connectivity testing.
  - Added user option to create custom favorite platform links.

---

## System Specs
- **Frontend:** React, TypeScript, Tailwind CSS, Lucide Icons, Motion
- **Backend:** Express, Node.js, Server-side Gemini API (`@google/genai`)
- **Persistence:** Local JSON Memory Store with API contract testing tool
