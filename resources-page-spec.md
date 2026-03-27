# External Resources — Page Specification

> **Route**: `/resources`
> **Nav position**: Replaces "Search" in the nav bar
> **Nav order**: Home · Explore · Learning Paths · Info Map · Roadmap · **Resources**
> **Data source**: `config/resources.json`

---

## What This Page Does

Displays curated cards linking to essential external tools, documentation, and reference sites that complement the portal's internal content. Each card opens the external link in a new tab.

Search functionality is NOT removed — it stays available on the Explore page via the keyword filter. We're just removing the dedicated Search nav item since Explore already covers it.

---

## Visual Design

### Page Header
```
External Resources
Essential tools, documentation, and reference material for AI-accelerated development.
```

### Cards Layout
- Responsive grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- Each card contains:
  - **Icon area** (top) — small favicon or category icon (32×32). If no icon URL, show a coloured circle with the first letter of the title.
  - **Title** — the resource name, bold
  - **Description** — 2-3 sentences explaining what this resource is and why it matters
  - **Tags** — small pills showing what the resource covers (e.g., "speckit", "ai-tools", "cursor")
  - **External link icon** (↗) — subtle indicator this opens in a new tab
- Entire card is clickable → opens `url` in a new tab
- Cards have a subtle hover effect (slight border colour change)

### Category grouping (optional, for future)
When there are 6+ cards, group them under headings like "Frameworks", "AI Tools", "Templates". For now with 3 cards, no grouping needed — just a flat grid.

---

## Config File: `config/resources.json`

```json
{
  "resources": [
    {
      "slug": "github-speckit",
      "title": "GitHub SpecKit Documentation",
      "description": "The official SpecKit documentation from GitHub. Covers the specification framework, command reference, configuration, and integration guides. This is the upstream source for the SpecKit methodology our SDD workflow is built on.",
      "url": "https://github.github.com/spec-kit/index.html",
      "tags": ["speckit", "specifications", "github", "framework"],
      "category": "Frameworks",
      "icon": null
    },
    {
      "slug": "cursor-ai-docs",
      "title": "Cursor AI Documentation",
      "description": "Official documentation for Cursor AI — the primary AI coding tool in our SDD workflow. Covers installation, configuration, keyboard shortcuts, context management, and best practices for using AI-assisted code generation effectively.",
      "url": "https://cursor.com/docs",
      "tags": ["cursor", "ai-tools", "ide", "code-generation"],
      "category": "AI Tools",
      "icon": null
    },
    {
      "slug": "full-stack-ai-agent-template",
      "title": "Full-Stack AI Agent Template",
      "description": "A reference implementation showing how to build a full-stack application using AI agents. Demonstrates patterns for AI-assisted development workflows, agent orchestration, and the kind of structured approach SDD formalises at enterprise scale.",
      "url": "https://vstorm-co.github.io/full-stack-ai-agent-template/",
      "tags": ["ai-agents", "full-stack", "template", "reference-implementation"],
      "category": "Templates",
      "icon": null
    }
  ]
}
```

---

## Component Structure

```
app/resources/page.tsx               # Resources page
components/resources/
  ResourceCard.tsx                   # Single card with icon, title, desc, tags, external link
```

---

## Future-Proofing

The config supports easy expansion. Future cards might include:
- Figma Make documentation
- GitHub Copilot documentation
- RRDS Design System (currently in footer, could also appear here)
- Anthropic Claude documentation
- CI/CD tool docs (GitHub Actions, etc.)

When the list grows to 6+, add `category` grouping headers on the page.

---

## Acceptance Criteria

- [ ] Route `/resources` works
- [ ] "Search" removed from nav, replaced with "Resources"
- [ ] Nav order: Home · Explore · Learning Paths · Info Map · Roadmap · Resources
- [ ] 3 cards render in a responsive grid
- [ ] Each card shows: title, description, tags
- [ ] Clicking a card opens the URL in a new tab
- [ ] External link indicator (↗) visible on each card
- [ ] Cards have hover effect
- [ ] Explore page still has its keyword search/filter functionality (not affected by this change)
- [ ] No broken nav links
