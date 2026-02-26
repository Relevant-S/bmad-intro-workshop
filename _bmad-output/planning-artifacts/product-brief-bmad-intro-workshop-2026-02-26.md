---
stepsCompleted: [1, 2, 3, 4, 5, 6]
status: complete
inputDocuments: []
date: 2026-02-26
author: Workshop
---

# Product Brief: bmad-intro-workshop

<!-- Content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

TaskFlow is a zero-friction, browser-based task management application designed for individual contributors and developers who need to capture and track tasks instantly — without accounts, logins, or setup overhead. In a market dominated by bloated productivity suites and underwhelming native apps, TaskFlow occupies a deliberate sweet spot: genuinely useful because of what it leaves out. The entire experience fits in a single browser tab, persists locally, and can be understood in 10 seconds.

---

## Core Vision

### Problem Statement

Modern task management tools force users into a false choice: either adopt a complex productivity platform with dashboards, teams, integrations, and onboarding — or settle for bare-bones note-taking that offers no structure at all. For individual contributors and developers, both options create friction that undermines the core goal: capturing a task quickly and getting back to work. The act of managing tasks should take seconds, not minutes.

### Problem Impact

Every moment spent navigating a task manager is a moment of broken flow. For developers and individual contributors, context switching is expensive — studies suggest it can take over 20 minutes to regain deep focus after an interruption. When the tool meant to reduce cognitive load actually adds to it, users abandon it entirely, falling back to scattered sticky notes, browser tabs, or simply trying to remember everything. Tasks get lost. Work slips through cracks.

### Why Existing Solutions Fall Short

- **Heavyweight platforms** (Notion, Asana, Monday, Jira): Require accounts, onboarding, team setup, and ongoing configuration. Designed for organizations, not individuals in the moment.
- **Native/lightweight apps** (Apple Reminders, Google Tasks): Still require authentication and are tied to ecosystems. Syncing adds complexity. Not instant-access in a browser.
- **Plain text/notes**: No structure, no completion tracking, no prioritization. Tasks disappear in the noise.

No existing solution offers the combination of: zero setup, instant access, structured task tracking, and browser-native simplicity.

### Proposed Solution

A web-based task management application that launches instantly in any browser with:
- **Zero authentication** — no accounts, no login, no sign-up
- **No backend** — all data lives in the browser via localStorage
- **Single-user, single-session** — no syncing complexity, no collaboration overhead
- **Sub-3-second task creation** — open the app, type a task, done
- **Minimal UI** — immediately understandable with no onboarding required

The MVP is scoped to be shippable in a single day and usable within 10 seconds of first visit.

### Key Differentiators

1. **Constraint-driven design**: The product's value comes from deliberate omission — no auth, no backend, no setup. This isn't a limitation; it's the core philosophy.
2. **Instant time-to-value**: From opening the URL to adding a first task in under 3 seconds. No competitor matches this.
3. **Zero commitment**: No account means no data anxiety, no password to remember, no spam emails. Use it or don't — no strings attached.
4. **Developer-resonant simplicity**: Built for the mental model of people who value efficiency and despise unnecessary complexity.

## Target Users

### Primary Users

**One core persona, two flavors — united by short-horizon task tracking.**

#### Flavor 1: The Developer in Flow

- **Context:** Mid-sprint, deep in a coding session. Browser is their workspace — terminals, docs, and code reviews live in tabs.
- **Trigger moment:** A task, bug, or idea surfaces that they can't act on right now but can't afford to forget.
- **Need:** Dump it somewhere in under 3 seconds and return to flow state. Zero friction, zero interruption.
- **Mindset:** Immediately distrusts anything requiring a login. Values speed and minimalism. Will abandon any tool that wastes their time.
- **Workaround today:** Commenting `// TODO` in code, pasting into a scratch buffer, or just hoping they'll remember.

#### Flavor 2: The Focused Solo Worker

- **Context:** A freelancer, writer, or designer managing their own workday independently. No team, no PM tool, no standup.
- **Trigger moment:** Start of the work day — needs to capture what matters today and check it off as they go.
- **Need:** A lightweight daily scratchpad with just enough task structure. Open in the morning, clear by EOD, start fresh tomorrow.
- **Mindset:** Team tools are overkill. Notes apps lack structure. Wants something purpose-built for solo daily focus.
- **Workaround today:** Sticky notes, plain text files, or a notes app repurposed as a task list.

#### Shared Characteristics

- **Task horizon:** Today, not this quarter. Short-horizon brain dumps, not project roadmaps.
- **Browser-native:** Lives in the browser already. A pinned tab fits naturally into their workflow.
- **Self-directed:** Doesn't need or want guidance, tooltips, or onboarding flows.
- **Trust signal:** Simplicity itself. If it looks simple and works immediately, they trust it.

### Secondary Users

Secondary users exist but do not drive design decisions. Students, researchers, and other solo knowledge workers may find value in the tool, but every product decision should be made for the primary persona. If it works for a developer in flow, it works for everyone else.

### User Journey

- **Discovery:** Shared as a link between developers ("just use this, it's instant"), found via GitHub repo or dev blog, or encountered in a "tools I use" recommendation. Never through an app store or marketing funnel.
- **First visit (the only onboarding):** User lands on the page. The UI *is* the onboarding — no splash screen, no tooltip tour, no welcome modal. Within 3 seconds they understand: type a task, hit enter, done.
- **Core usage loop:** Open tab → add tasks as they surface → check them off → close tab. For Flavor 1, this happens in bursts throughout a coding session. For Flavor 2, this is a morning-to-evening daily cycle.
- **"Aha!" moment:** The first time they add a task and realize there was zero friction. No account created. No settings configured. It just worked.
- **Retention pattern:** Becomes a pinned tab or bookmarked daily tool. Retained through habit and utility, not notifications or engagement hooks.

## Success Metrics

### User Success Signals

Since TaskFlow has no backend and no analytics pipeline, success is measured through observable human behavior rather than server-side data. This is intentional — the same constraint-driven philosophy that shapes the product shapes how we evaluate it.

**Primary success signals (in order of strength):**

1. **Organic sharing** — Someone shares the link unprompted. For a zero-auth tool discovered through dev channels, word-of-mouth is the strongest possible endorsement.
2. **Pinned tab behavior** — The app earns a permanent spot in the browser. Users don't pin things that aren't delivering daily utility.
3. **Forks and rebuilds** — For a dev-facing open-source tool, imitation validates both the concept and execution.
4. **Zero support questions** — If anyone needs to ask how it works, the 10-second test has failed. Silence is success.

**The core user success metric:** Someone uses TaskFlow three days in a row and never once experiences friction. No login frustration. No lost tasks. No confusion. Invisible utility — the tool disappears into the workflow.

### Business Objectives

There are no commercial business objectives — and that's a deliberate feature, not a gap.

TaskFlow is a portfolio/open-source utility project. The "business case" is a design thesis: **constraint-driven product thinking can produce something genuinely better than VC-funded alternatives within a narrow, well-defined scope.** The product itself is the argument.

**Strategic value:**
- Demonstrates product discipline — knowing what to leave out
- Serves as a proof of concept for constraint-driven design philosophy
- Functions as a portfolio piece that speaks through usage, not explanation

### Key Performance Indicators

Given the no-backend constraint, KPIs are qualitative and observation-based:

| Indicator | Target | Measurement Method |
|---|---|---|
| Cold-open usability | User adds first task within 10 seconds | In-person or screen-share observation |
| Task creation speed | Under 3 seconds from intent to saved task | Manual timing during usability checks |
| Comprehension time | Zero onboarding needed | Cold-open test: user says nothing, just uses it |
| Organic sharing | Link shared without prompting | Observed in dev communities, GitHub stars/forks |
| Daily utility signal | App becomes a pinned/bookmarked tab | Self-reported or observed in user conversations |
| Support burden | Zero "how do I..." questions | GitHub issues, community channels |

## MVP Scope

### Core Features

The MVP feature set is defined by the "10-second test" — every feature must be immediately obvious and require zero explanation.

**Task Creation**
- Single text input field + Enter key
- No fields, no metadata, no dropdowns — just text and go
- Sub-3-second flow from thought to saved task

**Task Completion**
- Single click/tap to mark a task as done (checkbox or strikethrough)
- No intermediate states — a task is either open or done

**Task Deletion**
- One action to remove a task, no confirmation modal
- Consistent with the zero-commitment philosophy: lightweight in, lightweight out

**Clear All Completed**
- One-action sweep to remove all completed tasks
- The digital equivalent of crumpling up a sticky note — the end-of-day reset for the Focused Solo Worker persona

**Data Persistence**
- All tasks persist via localStorage
- If browser data is cleared, tasks are gone — this is not a bug, it's philosophically consistent with zero-commitment design
- No backup, no export, no "are you sure?" dialogs

**Keyboard-First Interaction**
- Tab and Enter for full task lifecycle
- Hotkey to focus the input field from anywhere on the page
- A developer should never need to reach for the mouse

### Out of Scope for MVP

These are not deferred features — they are **permanent exclusions** that protect the product's core philosophy.

| Excluded Feature | Rationale |
|---|---|
| Priorities / categories / tags / due dates | Every metadata field creates a decision point. Every decision point is friction. |
| Drag-to-reorder | Implies hierarchy. Hierarchy implies management. Tasks are a flat list. |
| Dark mode toggle | Pick one theme and ship it. A toggle is a settings page waiting to happen. |
| Export / import | If you need to export tasks, you need a different tool. This isn't a database. |
| Animations / transitions | Add perceived latency. The UI must feel instantaneous. |
| Accounts / login | Core architectural constraint — zero auth, zero identity. |
| Backend / API | Core architectural constraint — client-only, localStorage only. |
| Multi-device sync | Requires a backend. Violates core architecture. |
| Onboarding / tooltips / welcome screens | The UI is the onboarding. If it needs explanation, it has failed. |
| Confirmation dialogs | "Are you sure?" is friction disguised as helpfulness. |
| Settings page | If it needs configuration, it's too complex. |

### MVP Success Criteria

The MVP passes when:
1. **The 10-second test** — A cold user opens the app and adds a task without any instruction
2. **The 3-second test** — Task creation from intent to saved takes under 3 seconds
3. **The keyboard test** — A developer can use the full task lifecycle without touching the mouse
4. **The silence test** — No one asks "how does this work?"
5. **The day test** — Shippable by a single developer in one day

### Future Vision

There is no v2 roadmap — and that's by design. The product surface area should never grow.

The only post-MVP consideration: **PWA support** — allowing the app to be "installed" as a standalone browser window. This enhances the delivery mechanism (pinned tab → standalone app), not the feature set. The product itself remains exactly the same.

**Design principle:** If TaskFlow works, it works forever as-is. Features are not added. The constraint is the product.
