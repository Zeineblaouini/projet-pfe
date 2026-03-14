# Ocean Signal UI Template

A modern, trust-oriented, deep-blue interface style designed for public-sector and high-reliability platforms (including government recruitment concours portals). Built for clarity, confidence, and low-friction navigation.

## Core Ideas
- Deep navy canvas with cool cyan highlights for institutional trust
- Clean card hierarchy for readable, predictable workflows
- Balanced contrast between primary actions and supporting content
- Tokenized color system for easy reuse across stacks
- Suitable for dashboards, results pages, and status-centric experiences

## Tokens
Use these CSS variables as the base visual language:

```css
.t11 {
  --bg: radial-gradient(circle at 100% 0%, rgba(100, 198, 255, 0.19), transparent 34%), #081726;
  --panel: rgba(255, 255, 255, 0.06);
  --panel-2: rgba(255, 255, 255, 0.10);
  --text: #eaf1ff;
  --muted: #9bc0d9;
  --primary: #62c7ff;
  --accent: #9bf0ff;
  --border: rgba(255, 255, 255, 0.16);
  --shadow: 0 18px 40px rgba(0, 0, 0, 0.34);
}
```

## UX Psychology Intent
- **Trust and legitimacy:** blue spectrum signals reliability and institutional tone.
- **Cognitive ease:** repeated card structure reduces interpretation effort.
- **Action confidence:** bright primary CTA stands out without aggressive contrast spikes.
- **Status transparency:** clear labels and metric blocks help users understand system state quickly.

## Layout Pattern
- Header block with title + concise context.
- Top info bar (`.app-top`) with one status badge.
- 3 concise metrics (`.stats`) for snapshot comprehension.
- 2 list rows for immediate tasks or notices.
- 2-button footer (`.actions`) with one clear primary action.

## Components
- **Top Bar (`.app-top`)**: section identity and trust state (e.g., “Clear”, “Verified”).
- **Badge (`.badge`)**: compact service status.
- **Metric Tile (`.stat`)**: value-first display with small semantic label.
- **List Row (`.list-item`)**: current procedural items and urgency hints.
- **Buttons (`.btn`, `.btn.primary`)**: neutral secondary + gradient primary.

## Recommended Use Cases
- Candidate dashboard overview
- Exam scheduling and center allocation
- Publication of concours results
- Incident/operations status panels
- Public-service portal landing modules

## Prompt (Reusable)
Use this prompt to generate a page in the Ocean Signal style:

```text
Create a modern HTML/CSS interface using the "Ocean Signal" design language.
Requirements:
- Deep navy background with subtle radial cyan glow.
- Glass-like panels with thin translucent borders.
- Typography that prioritizes clarity and public-service trust.
- Include: top status bar, 3 metric cards, 2 actionable list rows, and primary/secondary CTAs.
- Tone should fit a government recruitment concours platform: transparent, calm, reliable.
- Keep UI minimal, responsive, and readable on mobile.
- Use tokenized CSS variables for colors, spacing, borders, and shadows.
```

## Reference
Implemented sample lives in `test.html` under the `Ocean Signal` card (theme `t11`).
