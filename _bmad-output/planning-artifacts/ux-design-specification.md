---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
status: complete
inputDocuments:
  - product-brief-bmad-intro-workshop-2026-02-26.md
  - prd.md
---

# UX Design Specification TaskFlow

**Author:** Workshop
**Date:** 2026-02-26

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

TaskFlow is a zero-friction, browser-based task manager built on constraint-driven design philosophy. No accounts, no backend, no configuration — the value comes from deliberate omission. A React SPA with localStorage persistence, designed to be understandable in 10 seconds and shippable in one day. The constraint is the product.

### Target Users

Two flavors of one core persona united by short-horizon task tracking:

- **The Developer in Flow:** Mid-coding session, needs to dump a thought in 3 seconds and return to deep work. Keyboard-first, browser-native, instantly distrusts anything with a login. Lives in pinned tabs.
- **The Focused Solo Worker:** Freelancer or independent professional managing their own day. Needs a morning-to-evening scratchpad — add tasks, check them off, clear the slate, repeat. Team tools are overkill; notes apps lack structure.

Shared traits: short time horizons (today, not this quarter), self-directed confidence, browser as primary workspace, trust earned through simplicity.

### Key Design Challenges

1. **The "Is This It?" Problem:** Extreme minimalism risks feeling broken or unfinished. The mitigation is design execution: a clearly focal input field with purposeful placeholder text (e.g., "Add a task...") and strong visual hierarchy make the empty state read as "ready and waiting," not "still loading." An empty task list that looks like an empty task list is self-explanatory. The visual design must communicate intentionality without any explanatory text.
2. **Keyboard-First Without Keyboard-Only Feel:** Flawless Tab/Enter/Space navigation with proper focus management, while remaining natural for mouse and touch users. Delete action must be discoverable but not visually noisy.
3. **The "Clear Completed" Confidence Gap:** Batch destructive action with no confirmation dialog requires the completed/open visual distinction to be so clear that clearing feels like cleanup, not deletion.

### Design Opportunities

1. **The Silent Trust Moment:** Instant render from localStorage on return visits — no loading, no reconnecting. The app should feel like it was never closed. This is the emotional hook.
2. **Typography as the Entire Design System:** With no icons, colors, or chrome, type treatment IS the interface. Font, weight, spacing, and strikethrough become the complete visual language — constraint as aesthetic advantage.
3. **The Pinned Tab Identity:** A well-crafted minimal favicon becomes TaskFlow's always-visible brand presence in the tab bar for hours of daily use.

## Core User Experience

### Defining Experience

The core user action is **task capture** — the moment between "I just thought of something" and "it's recorded." Everything else (completing, deleting, clearing) is housekeeping around that central verb. If capture takes more than 3 seconds or requires any cognitive overhead, the product has failed. The entire UI, interaction model, and visual hierarchy serve this one action.

### Platform Strategy

- **Platform:** Web-only, single browser tab — the browser IS the platform
- **Input model:** Keyboard-primary, mouse/touch-compatible
- **Offline:** Not applicable — zero network dependency after initial page load; the app is architecturally offline by default
- **Responsive:** Not a design target — a single input field + flat list renders correctly at any width as a natural consequence of simplicity
- **Deployment model:** Pinned browser tab. Not an app store listing, not a bookmark — a permanent resident of the tab bar

### Effortless Interactions

| Interaction | Design Requirement |
|---|---|
| Opening and typing | Input auto-focused on load — zero clicks to begin capture |
| Adding a task | Type + Enter. No fields, no dropdowns, no decisions |
| Returning next day | Instant render from localStorage — no login, no sync, no spinner |
| Completing a task | Single click/tap or keyboard action. Binary toggle, no intermediate states |
| Morning reset | "Clear completed" as single action — yesterday is gone, today begins |

### Critical Success Moments

1. **The 3-Second Capture:** Developer dumps a thought and returns to code in under 5 seconds total. If this fails, they revert to TODO comments.
2. **The Silent Persistence:** Tasks appear on return with zero ceremony. Trust is built by the absence of friction, not the presence of features.
3. **The 10-Second Comprehension:** A first-time visitor understands the entire product without a single word of instruction. The UI is the onboarding.
4. **The Graceful Nothing:** Data loss produces no error state. Empty looks identical to first visit. The absence of failure handling IS the design.

### Experience Principles

1. **Capture is sacred.** Every design decision protects the speed and simplicity of getting a thought into the list. Nothing competes with the input field.
2. **Silence is trust.** The app earns confidence by never asking for anything — no login, no permissions, no confirmations. The quieter it is, the more it's trusted.
3. **The constraint is the feature.** What's missing is what makes it work. No feature is added; features are defended against.
4. **Invisible until needed, obvious when reached for.** The input is ready before you click. The checkbox is where you expect it. Delete is discoverable but unobtrusive. Nothing surprises; nothing hides.

## Desired Emotional Response

### Primary Emotional Goals

The primary emotion TaskFlow evokes is **relief** — the exhale when something works without asking anything of you. The tool should feel like an extension of the user's own memory: zero resistance between thought and recorded task. For the daily-cycle user, the secondary emotion is **calm clarity** — the settled feeling of knowing what's in front of you after clearing yesterday's slate.

### Emotional Journey Mapping

| Moment | Desired Feeling | Opposite to Avoid |
|---|---|---|
| First discovery | Instant comprehension, quiet approval — "Oh, that's it? Nice." | Confusion, skepticism |
| First task capture | Relief — thought safely externalized with zero effort | Frustration, disorientation |
| Returning next day | Quiet trust — "it's just there, like I left it" | Anxiety about data survival |
| Completing a task | Clean satisfaction — a checkmark, not a celebration | Annoyance at animations or fanfare |
| Clearing completed | Fresh start — clean slate, new page energy | Regret, fear of accidental loss |
| Data loss | Shrug — "oh well, I'll re-add what matters" | Panic, betrayal |

### Micro-Emotions

- **Confidence over confusion:** Every element is self-evident. No user ever wonders "what does this do?"
- **Trust over skepticism:** Built through consistent, silent behavior — tasks persist, actions are instant, nothing surprising happens.
- **Calm over excitement:** No dopamine hits, no celebrations, no gamification. The emotional register is steady — like a well-made hand tool.

### Design Implications

| Emotion | Design Implication |
|---|---|
| Relief (capture) | Auto-focused input, instant response, no intermediate UI states |
| Quiet trust (persistence) | No loading indicators, no "saved!" confirmations — silence IS the confirmation |
| Calm clarity (overview) | Clean typography, generous whitespace, no visual noise |
| Confidence (interaction) | Semantic, predictable controls — checkbox looks like a checkbox, input looks like an input |
| Fresh start (clearing) | Completed tasks visually "already gone" (faded/struck-through) so clearing feels like tidying, not deleting |

### Emotional Design Principles

1. **Design for the exhale.** Every interaction should end with the user feeling lighter, not heavier. No cognitive residue.
2. **Earn trust through silence.** Never confirm what doesn't need confirming. Never celebrate what doesn't need celebrating. The absence of noise is the presence of trust.
3. **Steady, not exciting.** The emotional register is a reliable hand tool, not a slot machine. Consistent, predictable, calm.
4. **The shrug test.** If something goes wrong, the appropriate user response is a shrug, not a panic. Design for graceful indifference to edge cases.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**1. Google Search Homepage**
The strongest parallel to TaskFlow. One input field, zero explanation, total confidence. The most visited page on the internet teaches you nothing and asks you nothing — you just type. The empty white page with a single input is the most successful "Is This It?" design in history, proving that an input field with clear purpose needs no onboarding. The parallel to TaskFlow's empty state is nearly 1:1: a single input, an implied action, total user confidence.

**Key lesson:** The courage of emptiness. The input field IS the interface. Everything else is secondary.

**2. Hacker News**
Zero design, zero JavaScript interactions, zero onboarding. Loads instantly, does exactly one thing (links + discussion), and never changes. The absence of polish IS the trust signal for developers. They look at HN and think "someone like me built this." For TaskFlow, this means: don't look "designed" in a way that signals marketing — look *crafted* in a way that signals engineering. Developers don't trust polish; they trust transparency.

**Key lesson:** Developer-audience products earn trust by looking simple, not polished. No animations, no transitions, no loading states.

**3. Apple Quick Note (capture mechanic)**
Swipe up and type — zero to capture in under a second. No title field, no folder selection, no formatting toolbar. The core mechanic is identical to TaskFlow's primary use case: capture the thought before it escapes. Critical distinction: Quick Note has OS-level integration backing its speed. TaskFlow must achieve the same capture immediacy earned entirely through web performance — no OS privilege. The bar is actually higher, making the achievement more meaningful.

**Key lesson:** Ruthless protection of the capture moment. When the user is in "dump a thought" mode, nothing competes with the input. Zero decisions, zero configuration, just type.

### Transferable UX Patterns

| Source | Pattern | Application to TaskFlow |
|---|---|---|
| Google Search | Single-input dominance — one field commands the entire viewport | Input field as visual and functional focal point of the entire app |
| Google Search | Empty state as ready state — emptiness communicates readiness, not absence | Empty task list reads as "waiting for your first task," not "something is missing" |
| Hacker News | Anti-polish trust signal — visible simplicity earns developer confidence | Visual design should feel crafted and engineering-honest, not marketing-polished |
| Hacker News | Zero-change reliability — the interface never surprises returning users | TaskFlow looks and works identically every visit. No A/B tests, no feature announcements |
| Apple Quick Note | Protected capture moment — nothing competes with the input during thought-dump | Auto-focused input, no competing UI elements, instant task appearance on Enter |

### Anti-Patterns to Avoid

| Anti-Pattern | Source | Why It's Wrong for TaskFlow |
|---|---|---|
| Modal onboarding, account creation, feature tours | Todoist, TickTick first-run | Everything TaskFlow's persona actively runs from — friction disguised as helpfulness |
| "Type '/' for commands" empty-state instruction | Notion blank page | Teaches a system rather than describing an action. TaskFlow's placeholder must describe what to do ("Add a task..."), not how the tool works |
| "Saved!" toast notifications | Various productivity apps | Confirms what doesn't need confirming. Breaks "earn trust through silence" principle |
| Celebration animations on task completion | Todoist karma, Habitica | Creates excitement where calm satisfaction is the target emotion. Violates "steady, not exciting" |
| Settings page or preferences | Most task apps | If it needs configuration, it's too complex. One design, no options |

### Design Inspiration Strategy

**Adopt:**
- Google's single-input dominance as the primary layout pattern
- HN's zero-change, zero-surprise returning-user experience
- Apple Quick Note's protected capture moment as the interaction model

**Adapt:**
- Google's empty-state confidence for a task list context (empty list = ready, not broken)
- HN's anti-polish aesthetic toward "crafted engineering" rather than "no design" — TaskFlow should be intentionally minimal, not accidentally bare

**Avoid:**
- Any onboarding, tooltips, or instructional UI
- Any confirmation feedback (toasts, "saved!" messages, celebration animations)
- Any system-teaching placeholder text — describe the action, not the tool
- Any visual polish that signals "marketing product" rather than "developer tool"

## Design System Foundation

### Design System Choice

**Custom design vocabulary** — not a framework, not a component library, not even a traditional "design system." TaskFlow's UI is four interactive elements styled by typography, whitespace, and a single completion state. The design foundation is a minimal set of tokens that fits in a single CSS file.

This is a deliberate architectural decision aligned with the product philosophy: the constraint is the feature, and that applies to tooling as much as functionality.

### Rationale for Selection

| Factor | Assessment |
|---|---|
| Bundle budget | 100KB total including React. Zero room for a CSS framework or component library |
| Component count | 4 interactive elements (input, list item, checkbox, button). No library needed |
| Visual identity | "Crafted engineering" aesthetic — must not look like a Material/Ant/Bootstrap app |
| Team size | Solo developer, one-day build. Custom CSS for this scope is faster than learning/configuring a framework |
| Maintenance | Fewer dependencies = fewer breaking changes. Plain CSS requires no toolchain |
| PRD constraint | "No CSS framework — the UI is too simple to justify one" |

### Implementation Approach

Plain CSS with a minimal token-based structure:

- **CSS custom properties** for design tokens (colors, spacing, type scale)
- **Single CSS file** — no modules, no preprocessors, no build step for styles
- **Semantic HTML as the component system** — `<input>`, `<ul>/<li>`, `<button>`, `<label>` do the work that component libraries typically abstract
- **No utility classes** — with ~50 lines of meaningful CSS, utility classes add abstraction without reducing complexity

### Customization Strategy

There is no customization strategy — by design. No dark mode toggle, no theme picker, no user preferences. One theme, one type scale, one set of spacing values. The design is fixed because the product philosophy rejects configuration.

Design tokens exist for maintainability (developer can adjust values in one place), not for user-facing customization.

**Token inventory:**
- **Colors:** 3-4 values (text, muted/completed text, background, focus/accent)
- **Typography:** 1 font family, 2-3 sizes (input, task text, button/secondary)
- **Spacing:** 3-4 values (component padding, list item gap, section margin)
- **States:** Focus ring style, completed task treatment (strikethrough + reduced opacity)

## Defining Core Experience

### Defining Experience

**"Think it, type it, it's captured."**

The defining experience is the zero-friction capture moment: the user has a thought, their fingers are already in a focused input field, they type, press Enter, and the task exists. Three words of user effort. No decisions made, no UI navigated, no friction experienced. If this interaction takes more than 3 seconds or requires any cognitive overhead, the product has failed.

### User Mental Model

Users carry the mental model of a **sticky note**: grab it, scribble, stick it somewhere visible. The digital equivalent: focus lands on input, fingers type, Enter commits. The task list is the desk surface where sticky notes accumulate.

**Current workarounds TaskFlow replaces:**

| Workaround | Strength | Weakness | How TaskFlow Wins |
|---|---|---|---|
| `// TODO` in code | Instant capture, zero context switch | Tasks buried in files, never reviewed | Same speed, but visible and reviewable |
| Scratch buffer / text file | Fast to open, no structure | Tasks blur into notes, no completion tracking | Same speed, with checkbox structure |
| Mental stack | Zero friction to "capture" | Infinite friction to recall | Externalizes memory without adding friction |

### Success Criteria

| Criterion | Measurement | Rationale |
|---|---|---|
| Zero-click capture start | Input focused on page load/tab switch | Eliminates "where do I click?" moment |
| Sub-3-second thought-to-task | Type + Enter = done | Faster than any alternative including TODO comments |
| Instant visual confirmation | Task appears in list immediately, no animation | Eye confirms capture — silence, not celebration |
| Zero decisions during capture | No category, priority, date, or project fields | Every dropdown is a context switch |
| Keyboard-complete lifecycle | Tab/Enter/Space for all actions | Developer never reaches for mouse |

### Novel UX Patterns

**None — by design.** TaskFlow uses exclusively established interaction patterns: text input + Enter, checkbox toggle, item list, delete button. Every interaction maps to something users already know from search boxes, chat inputs, and paper to-do lists.

The innovation is *what's missing*: the novelty is subtraction, not addition. The "aha" moment comes from the absence of everything users expect to find and dread dealing with (accounts, settings, onboarding, confirmation dialogs).

### Experience Mechanics

**Primary Loop — Task Capture:**

| Phase | Duration | What Happens | User Effort |
|---|---|---|---|
| Initiation | 0 sec | Switch to tab. Input already focused, cursor blinking. | Cmd+Tab or click tab |
| Interaction | 1-2 sec | Type task text. No click, no field selection, no auto-suggest. | Typing only |
| Feedback | Instant | Enter pressed. Task appears at bottom of list. Input clears, retains focus. | One keystroke |
| Completion | 0 sec | Capture is done. User types next task or leaves. No confirmation shown. | None |

**Secondary Loops — Housekeeping:**

| Action | Mechanic | Feedback | Design Note |
|---|---|---|---|
| Complete task | Click checkbox or keyboard Enter/Space | Instant strikethrough + opacity fade | One action, one visual change |
| Delete task | Hover/focus reveals delete affordance → click | Task removed from list immediately | No confirmation, no undo toast |
| Clear completed | Click "Clear completed" action | All struck-through tasks vanish | Morning reset — list shows only open tasks |

## Visual Design Foundation

### Color System

Deliberately restrained — three functional colors and one accent, serving the "unremarkable on purpose" aesthetic.

| Token | Value | Usage |
|---|---|---|
| `--color-text` | `#1a1a1a` | Primary text — tasks, input. Near-black for softer contrast than pure black |
| `--color-text-muted` | `#888888` | Completed tasks, placeholder text. Clearly subordinate, still legible |
| `--color-bg` | `#ffffff` | Background. Pure white — clean paper |
| `--color-border` | `#e0e0e0` | Input border, subtle dividers. Present but unobtrusive |
| `--color-accent` | `#2563eb` | Focus ring only. Functional accessible blue — not brand-y, just "you're here" |

No success/warning/error colors. TaskFlow has no states that need those signals. The color system is as constrained as the product.

**Contrast ratios:** `#1a1a1a` on `#ffffff` = 17.4:1 (AAA). `#888888` on `#ffffff` = 3.5:1 (AA large text — completed tasks visually demoted by design, remain legible).

### Typography System

| Token | Value | Rationale |
|---|---|---|
| `--font-family` | `system-ui, -apple-system, sans-serif` | System font stack — zero load time, native feel, no web font request |
| `--font-size-input` | `16px` | Primary input — prevents iOS zoom-on-focus |
| `--font-size-task` | `15px` | Task items — subtle hierarchy below input |
| `--font-size-secondary` | `13px` | Button text, secondary actions |
| `--line-height` | `1.5` | Comfortable reading density |
| `--font-weight-normal` | `400` | All text — no bold needed in this UI |

System fonts chosen for performance (zero network requests), native feel on every platform, and alignment with the "engineering-honest" aesthetic. San Francisco on Mac, Segoe UI on Windows, Roboto on Android.

### Spacing & Layout Foundation

**Base unit: 8px.** All spacing is a multiple of 8 for consistent visual rhythm.

| Token | Value | Usage |
|---|---|---|
| `--space-xs` | `4px` | Tight gaps within components |
| `--space-sm` | `8px` | Inner component padding |
| `--space-md` | `16px` | Component padding (input, task items) |
| `--space-lg` | `24px` | Section spacing (input area to task list) |
| `--space-xl` | `48px` | Page margins (content inset from viewport) |

**Layout approach:**
- Single column, vertically stacked — no grid system needed for a linear list
- Content max-width: ~600px, centered horizontally
- Flanking whitespace communicates intentionality, not emptiness
- Generous vertical spacing between tasks — at 4-6 daily items, space is abundant

**Completed task treatment:**
- `text-decoration: line-through` on task text
- Entire row opacity reduced to ~0.5
- Creates "already gone" visual impression — clearing completed tasks feels like tidying, not deleting

### Accessibility Considerations

- **Color contrast:** Primary text exceeds WCAG AAA (17.4:1). Muted text meets AA for large text (3.5:1).
- **Focus indicators:** `--color-accent` blue focus ring on all interactive elements — visible, standard, accessible
- **Font sizing:** 16px input prevents iOS auto-zoom. No text smaller than 13px.
- **System fonts:** No FOUT/FOIT — text renders immediately on every platform
- **Reduced motion:** No animations to disable — static UI by philosophy, not by media query

## Design Direction Decision

### Design Directions Explored

A single design direction was pursued — deliberately. The visual foundation established in the previous step (white background, near-black text, system fonts, centered single column, zero decoration) is not one option among many; it is the only direction philosophically consistent with the product. Exploring alternatives (bolder accents, card layouts, dark themes) would contradict the constraint-driven design principles. Multiple mockup variations were replaced with a single direction shown across six key UI states.

### Chosen Direction

**Minimal functional** — the UI equivalent of well-written code. No element exists without a purpose. No visual treatment is applied for aesthetics alone. The design communicates through typography, whitespace, and the absence of noise.

**Reference mockup:** `planning-artifacts/ux-design-directions.html` — interactive showcase of all key states.

### Design Rationale

| Decision | Rationale |
|---|---|
| Single direction, not multiple options | The visual foundation is a direct expression of product philosophy — alternatives would be philosophically inconsistent |
| State-based showcase over style variations | Seeing the same design across empty, active, completed, and keyboard states is more useful than seeing different skins on the same state |
| No decorative elements | Every pixel must earn its place. Decoration signals "marketing product"; restraint signals "engineering tool" |
| Delete affordance on hover AND focus | Two discovery paths: mouse users see delete on hover, keyboard users see delete on focus. Both paths must work — hidden at rest, revealed on interaction. "Invisible until needed, obvious when reached for" |
| "Clear completed" as text link, not button | De-emphasizes the action visually — it's housekeeping, not a primary interaction. Appears only when completed tasks exist |

### Implementation Approach

The mockup HTML serves as a direct implementation reference:
- All CSS custom properties match the token inventory from the design system foundation
- HTML structure uses semantic elements (input, ul/li, button, label)
- Interactive states (hover, focus, completed) are demonstrated with exact visual treatments
- The mockup can be used as a starting point for the actual component CSS

## User Journey Flows

### Journey 1: Task Capture (Marcus — Developer in Flow)

```mermaid
flowchart TD
    A[User switches to TaskFlow tab] --> B{Input field focused?}
    B -->|Yes - auto-focus on load| C[User types task text]
    B -->|No - rare edge case| D[User presses hotkey or clicks input]
    D --> C
    C --> E[User presses Enter]
    E --> F{Input empty?}
    F -->|Yes| G[Nothing happens - ignore empty submit]
    F -->|No| H[Task added to bottom of list]
    H --> I[Input cleared, focus retained]
    I --> J{User done?}
    J -->|Add another| C
    J -->|Done| K[User switches away - Cmd+Tab]
```

**Flow notes:** No branching complexity. No error states. No loading. The entire capture path is a straight line: focus → type → Enter → done. The only guard is ignoring empty submissions.

### Journey 2: Next-Day Return & Keyboard Workflow (Marcus)

```mermaid
flowchart TD
    A[User opens laptop / clicks TaskFlow tab] --> B[App renders instantly from localStorage]
    B --> C[Previous tasks visible - input auto-focused]
    C --> D{User intent?}
    D -->|Review & complete tasks| E[Tab to task list]
    E --> F[Focus lands on first task row - focus ring visible]
    F --> G{Action?}
    G -->|Complete| H[Enter/Space - task toggles to completed]
    H --> I[Strikethrough + fade applied instantly]
    I --> J[Tab to next task row]
    J --> G
    G -->|Skip| J
    G -->|Delete| K[Press Delete/Backspace key on focused row]
    K --> L[Task removed from list]
    L --> J
    D -->|Add new tasks| M[Input already focused - type + Enter]
    M --> N[New task appears at bottom]
    N --> D
    D -->|Done reviewing| O[User begins work]
```

**Keyboard tab order — design tradeoff to resolve at implementation:**

Two viable approaches exist for the delete affordance:

| Approach | Tab Stops per Task | Delete Discovery | Keyboard Efficiency |
|---|---|---|---|
| **Option A: Delete as secondary tab stop** | 2 (checkbox + delete button) | Fully discoverable via Tab | 12 tabs to traverse 6 tasks — degrades with list length |
| **Option B: Delete via key on focused row** | 1 (task row only) | Requires user to know Delete/Backspace key | 6 tabs to traverse 6 tasks — scales cleanly |

**Recommendation:** Option B (single tab stop per task row, Delete/Backspace key removes focused task) better serves the keyboard-efficiency principle and the developer persona's expectations. Developers expect modifier keys. However, the delete key binding should be documented in an ARIA label or discoverable via the hover state for mouse users. This tradeoff should be validated during implementation and tested with keyboard-primary users.

### Journey 3: Morning-to-Evening Daily Cycle (Priya)

```mermaid
flowchart TD
    A[Morning: Open TaskFlow] --> B[Yesterday's tasks visible]
    B --> C{Completed tasks present?}
    C -->|Yes| D[Click 'Clear completed']
    D --> E[All struck-through tasks removed instantly]
    C -->|No| E
    E --> F[Carry-over tasks remain]
    F --> G[Add today's tasks - type + Enter loop]
    G --> H[Daily task list ready - 3-6 items typical]

    H --> I[Throughout day: work sessions]
    I --> J[Complete task - click checkbox]
    J --> K[Task fades with strikethrough]
    K --> I

    I --> L[End of day]
    L --> M{All tasks done?}
    M -->|Yes| N[Close laptop - nothing to save]
    M -->|No| O[Uncompleted tasks carry over automatically]
    O --> N
```

**Flow notes:** Clear morning ritual (clear → add) and invisible evening exit (just close). No explicit "save" or "end session." Carry-over is automatic via localStorage persistence.

### Journey 4: First-Time Discovery — The 10-Second Test (Alex)

```mermaid
flowchart TD
    A[User clicks shared link] --> B[Page loads < 1 second]
    B --> C[User sees: input field + empty list]
    C --> D{User understands UI?}
    D -->|Yes - input + placeholder is self-explanatory| E[User types a test task]
    E --> F[Presses Enter]
    F --> G[Task appears in list]
    G --> H[User clicks checkbox]
    H --> I[Task marked complete - strikethrough]
    I --> J['Aha' moment: zero friction, no account, it just works]
    J --> K{User returns?}
    K -->|Yes - bookmarks or pins tab| L[Becomes daily user]
    K -->|No| M[No harm - zero commitment]
    D -->|No - UI unclear| N[DESIGN FAILURE: UI needs revision]
```

**Flow notes:** If step D goes to N, the 10-second test has failed. The placeholder "Add a task..." and visual hierarchy of the input field are the entire onboarding. There is no plan B.

### Journey 5: Data Loss — The Graceful Nothing (Marcus)

```mermaid
flowchart TD
    A[User clears browser data / localStorage wiped] --> B[User opens TaskFlow tab]
    B --> C[App renders with empty state]
    C --> D{Identical to first visit?}
    D -->|Yes| E[User sees empty input + empty list]
    E --> F{User reaction?}
    F -->|Shrug - re-adds important tasks| G[Normal task capture flow]
    F -->|Didn't notice - had no tasks| H[Normal usage continues]
    D -->|No - error message or different state| I[DESIGN FAILURE: app treats data loss as error]
```

**Flow notes:** This flow is intentionally identical to Journey 4 (first visit). No error state, no recovery prompt. The app is stateless from a UX perspective. Empty state = first visit = data loss state. One design, three contexts.

### Journey Patterns

Three patterns repeat across all five journeys:

**1. Zero-Decision Entry:** Every journey starts at a ready state. No login, no selection, no "what do I do first?" Input focused, list visible, next action obvious.

**2. Single-Action Outcomes:** Every user action produces exactly one visual result, instantly. Enter → task appears. Click checkbox → strikethrough. Click clear → tasks vanish. No intermediate states, no loading, no "processing..."

**3. Silent Exit:** Every journey ends with the user simply leaving. No save dialog, no "are you sure?", no session timeout. The app asks nothing on exit because it saved everything already.

### Flow Optimization Principles

1. **Zero branch depth.** No flow requires more than one decision point. If a journey has nested decisions, it's too complex.
2. **Failure states are design failures.** The only error paths in these flows are labeled "DESIGN FAILURE" — they represent UX bugs, not user mistakes. Users cannot make mistakes in TaskFlow.
3. **Entry equals ready.** Every flow begins at a ready state. No setup, no loading, no preconditions.
4. **Exit is invisible.** No flow has an explicit "end" action. The user just stops. The app handles it.

## Component Strategy

### Component Inventory

TaskFlow requires exactly four components. All are load-bearing — none can be cut without breaking a core journey.

| Component | HTML Foundation | Purpose |
|---|---|---|
| TaskInput | `<input type="text">` | Task capture — the sacred interaction |
| TaskItem | `<li>` + `<input type="checkbox">` + `<button>` | Display, complete, and delete a single task |
| TaskList | `<ul>` | Container for task items — handles empty and populated states |
| ClearCompletedAction | `<button>` | Batch removal of completed tasks — the morning reset |

### Component Specifications

#### TaskInput

- **States:** default (focused, placeholder visible), typing (user text), after submit (cleared, focus retained)
- **Focus:** Auto-focused on page load. `--color-accent` focus ring on keyboard focus.
- **Font:** `--font-size-input` (16px) — prevents iOS zoom-on-focus
- **Behavior:** Enter submits and clears. Empty submissions ignored silently.
- **Accessibility:** `aria-label="Add a task"`, semantic `<input>` element

#### TaskItem

- **States:** default (open), completed (strikethrough + 0.5 opacity), hover (delete ✕ revealed), keyboard focused (focus ring + delete revealed)
- **Completion toggle:** Click checkbox or Enter/Space when row is focused
- **Delete:** Revealed on hover (mouse) AND on focus (keyboard). Recommended keyboard shortcut: Delete/Backspace key on focused row to avoid doubling tab stops (see Journey 2 tradeoff analysis)
- **Accessibility:** `<input type="checkbox">` with `<label>`, delete button with `aria-label="Delete task: [task text]"`, visible focus ring

#### TaskList

- **Empty state:** Nothing rendered — no "no tasks yet" message. Empty list is indistinguishable from first visit by design.
- **Populated state:** Flat list in creation order (newest at bottom), consistent `--space-md` vertical spacing
- **Accessibility:** Semantic `<ul>/<li>` — screen readers announce list and item count natively

#### ClearCompletedAction

- **Visibility:** Rendered only when completed tasks exist. Hidden otherwise.
- **Visual treatment:** `--font-size-secondary`, `--color-text-muted`, right-aligned below task list
- **Hover:** Text color to `--color-text` for subtle emphasis
- **Accessibility:** `aria-label="Clear all completed tasks"`

### Component Implementation Strategy

No phasing — all four components are needed from day one for a complete product. Implementation approach:

- **Semantic HTML first:** Every component starts as the correct native element, not a styled div
- **CSS tokens:** All visual properties reference design system custom properties
- **React state:** Single task array in state; components are presentational wrappers around native elements
- **No abstractions:** Four components don't need a component architecture, shared utilities, or HOC patterns

## UX Consistency Patterns

### Action Hierarchy

| Tier | Action | Visual Treatment | Rationale |
|---|---|---|---|
| Primary | Add task (Enter key) | No visible button — input field IS the action | Capture is sacred — zero visual competition |
| Secondary | Toggle completion | Native checkbox, standard styling | Universally understood, one action |
| Tertiary | Delete / Clear completed | Muted text, revealed on hover/focus or conditional visibility | Housekeeping stays out of the way |

**Pattern rule:** No action is styled as a traditional button with background/border. Primary is invisible (Enter key). Secondary is a native checkbox. Tertiary actions are text-styled. Buttons with visual weight would compete with the input field.

### Feedback Patterns

All feedback is the direct visual change itself — never a separate notification.

| Event | Feedback | Explicitly Excluded |
|---|---|---|
| Task added | Appears at bottom of list, input clears | No toast, no animation, no "Task added!" |
| Task completed | Strikethrough + opacity fade | No celebration, no sound, no counter |
| Task deleted | Removed from list | No undo toast, no confirmation |
| Clear completed | Completed tasks removed | No "N tasks cleared" message |
| Empty submission | Nothing happens | No validation error message |
| Page load (with data) | Tasks render instantly | No spinner, no skeleton, no "Welcome back" |
| Page load (no data) | Empty input + empty list | No onboarding, no "Get started!" |

**Pattern rule:** The UI state IS the feedback. "Earn trust through silence."

### Empty States

One empty state design serves all contexts:

| Context | Display | Why Same |
|---|---|---|
| First visit | Focused input + empty list | UI is the onboarding |
| All tasks cleared | Focused input + empty list | Ready for new tasks |
| localStorage lost | Focused input + empty list | Stateless by design |

**Pattern rule:** No differentiated empty states. No "Welcome!", no "All done!", no error messages. One design, all contexts. Empty always means "ready."

### Form Patterns

- **Validation:** None. Any non-empty string is valid. No character limits, no format rules.
- **Submission:** Enter key only. No visible submit button. Input clears and retains focus.
- **Error handling:** None. Empty submission → silent no-op.

**Pattern rule:** No form validation UI exists because no validation rules exist. The absence of error states is a feature.

### Focus Management

| Context | Focus Behavior |
|---|---|
| Page load | Input auto-focused |
| After task submission | Input retains focus |
| After task deletion | Focus moves to next task (or input if list empty) |
| After clear completed | Focus moves to input |
| Hotkey pressed | Focus returns to input from anywhere |

**Pattern rule:** Focus always has a home — the input field. Any action that could leave focus ambiguous returns it to the input. The user is never "lost."

## Responsive Design & Accessibility

### Responsive Strategy

TaskFlow does not need a responsive design strategy in the traditional sense. The entire UI — a single text input and a flat list — is inherently responsive. An `<input>` at `width: 100%` inside a max-width container works at every screen width. A `<ul>` of text items stacks vertically by default. No multi-column layouts, no side navigation, no complex grids.

What we need is to not break the natural responsiveness:

| Concern | Approach |
|---|---|
| Narrow screens (mobile) | Container shrinks naturally. Page margins reduce below ~480px |
| Wide screens (desktop) | Content max-width ~600px, centered. Flanking whitespace grows — desirable, not wasteful |
| Touch targets | Checkbox and delete affordance must meet 44x44px minimum touch area on mobile |
| Input behavior | 16px font prevents iOS zoom. No special mobile treatment needed |

### Breakpoint Strategy

**One breakpoint, one adjustment:**

| Breakpoint | Change |
|---|---|
| Below ~480px | Reduce horizontal page margins from `--space-xl` (48px) to `--space-md` (16px) |

No tablet breakpoint — layout is identical at 768px and 1024px. No mobile-first vs. desktop-first debate — the layout is the same everywhere except edge margins. The simplicity of the UI is the responsive strategy.

### Accessibility Strategy

**Target: Practical WCAG AA compliance** — not as a formal audit target, but as a natural consequence of semantic HTML and sensible design tokens.

| Requirement | Implementation | Notes |
|---|---|---|
| Keyboard-only operation | Tab/Enter/Space for full lifecycle. Hotkey to focus input. | Core feature, not accessibility add-on |
| Visible focus indicators | `--color-accent` focus ring on all interactive elements | Defined in design tokens |
| Color contrast (text) | `#1a1a1a` on `#ffffff` = 17.4:1 | Exceeds AAA |
| Color contrast (muted) | `#888888` on `#ffffff` = 3.5:1 | AA large text — completed tasks visually demoted by design |
| Semantic HTML | `<input>`, `<ul>/<li>`, `<button>`, `<label>`, `<input type="checkbox">` | Component strategy mandates native elements |
| ARIA labels | On all interactive elements where semantic HTML alone isn't sufficient | Specified per component |
| Screen reader support | Natural consequence of semantic markup + ARIA labels | No special mode needed |
| Touch targets | Minimum 44x44px for checkbox and delete on mobile | Implementation requirement |
| No animations | Nothing to accommodate for `prefers-reduced-motion` | Static UI by philosophy |
| No color-only information | Completed state uses strikethrough + opacity, not color alone | Colorblind-safe by design |

### Testing Strategy

**Responsive testing:**
- Chrome DevTools device emulation for viewport sizes
- Physical iPhone + Android spot-check for touch targets and iOS zoom behavior
- No extensive device lab needed — layout too simple to break across devices

**Accessibility testing:**
- Keyboard-only walkthrough of full task lifecycle (add, complete, delete, clear)
- VoiceOver (macOS/iOS) screen reader walkthrough — verify task list, checkbox states, and actions announced correctly
- `axe` or Lighthouse accessibility audit — automated baseline
- Color contrast verification against tokens in-browser

**Explicitly not tested for:** Complex responsive reflows, touch gestures, high contrast mode (default IS high contrast), multiple orientations (single column works in both).

### Implementation Guidelines

- **Use `rem` for font sizes** — respects user's browser font size preferences
- **Use CSS custom properties for all values** — single source of truth
- **Touch targets via padding** — checkbox and delete get generous padding to reach 44px tap area without visually enlarging elements
- **Tab order matches visual order** — critical for task list focus management
- **Never `outline: none`** — style focus indicators with `--color-accent`, never remove them
- **`<label>` wraps checkbox + text** — clicking task text toggles completion, expanding hit area naturally
