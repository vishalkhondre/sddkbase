/**
 * Root *_v3.html fragments → full pages under content/diagrams/
 * with :root CSS variables, navigation script, and data-slug on cards.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const NAV_SCRIPT = `
<script>
(function () {
  function portalBasePath() {
    var path = window.location.pathname || '';
    var marker = '/content/diagrams/';
    var i = path.indexOf(marker);
    if (i >= 0) return path.slice(0, i);
    return '';
  }
  function navigateToSlug(slug) {
    if (!slug) return;
    var base = portalBasePath();
    var url = base + '/content/' + encodeURIComponent(slug);
    var target = window.parent && window.parent !== window ? window.parent : window;
    target.location.href = url;
  }
  document.querySelectorAll('.card[data-slug]').forEach(function (card) {
    card.addEventListener('click', function () {
      navigateToSlug(card.getAttribute('data-slug'));
    });
  });
})();
</script>
`.trim();

const ROOT_VARS = `
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --color-text-primary: #1e293b;
  --color-text-secondary: #475569;
  --color-text-tertiary: #64748b;
  --color-background-secondary: #f1f5f9;
  --color-border-secondary: #e2e8f0;
  --color-border-tertiary: #cbd5e1;
}
`.trim();

function wrapPage({ title, innerStyle, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<style>
${ROOT_VARS}
${innerStyle.trim()}
</style>
</head>
<body>
${body.trim()}
${NAV_SCRIPT}
</body>
</html>
`;
}

/** Extract inner text of first matching class block. */
function innerText(fragment, className) {
  const re = new RegExp(`<div class="${className}">([^<]*)</div>`);
  const m = fragment.match(re);
  return m ? decodeHtmlEntities(m[1].trim()) : '';
}

function decodeHtmlEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function findCardBlocks(html) {
  const blocks = [];
  let i = 0;
  while (true) {
    const start = html.indexOf('<div class="card ', i);
    if (start < 0) break;
    const openEnd = html.indexOf('>', start);
    if (openEnd < 0) break;
    const openTag = html.slice(start, openEnd + 1);
    const cm = openTag.match(/class="card (ns|done|gap)"/);
    if (!cm) {
      i = start + 1;
      continue;
    }
    let depth = 1;
    let j = openEnd + 1;
    while (j < html.length && depth > 0) {
      const nextOpen = html.indexOf('<div', j);
      const nextClose = html.indexOf('</div>', j);
      if (nextClose < 0) break;
      if (nextOpen >= 0 && nextOpen < nextClose) {
        depth += 1;
        j = nextOpen + 4;
      } else {
        depth -= 1;
        j = nextClose + 6;
      }
    }
    blocks.push({ start, end: j, cls: cm[1], inner: html.slice(openEnd + 1, j - 6) });
    i = j;
  }
  return blocks;
}

function addDataSlugs(html, resolveSlug) {
  const blocks = findCardBlocks(html);
  let out = '';
  let cursor = 0;
  for (const b of blocks) {
    out += html.slice(cursor, b.start);
    if (b.cls === 'gap') {
      out += `<div class="card gap">${b.inner}</div>`;
    } else {
      const mn = innerText(b.inner, 'mn');
      const ct = innerText(b.inner, 'ct');
      const slug = resolveSlug(mn, ct);
      const slugAttr = slug ? ` data-slug="${slug}"` : '';
      out += `<div class="card ${b.cls}"${slugAttr}>${b.inner}</div>`;
    }
    cursor = b.end;
  }
  out += html.slice(cursor);
  return out;
}

const diagramSrc = join(root, 'scripts/diagram-sources');
const sdlcRaw = readFileSync(join(diagramSrc, 'sdlc_coverage_map_v3.html'), 'utf8');
const sdlcStyle = sdlcRaw.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? '';
let sdlcBody = sdlcRaw.replace(/^\s*<style>[\s\S]*?<\/style>\s*/, '');

const sdlcSlug = (mn, ct) => {
  const k = `${mn}|||${ct}`;
  const map = {
    'M-UX-01|||UX research & discovery': 'B-UX-01-ux-research-guide',
    'M-UX-02|||IA + wireframing': 'B-UX-02-ia-wireframing-guide',
    'M-UX-03|||AI-assisted UI design': 'B-UX-03-ai-ui-design-guide',
    'M-UX-04|||DesignBriefs handoff': 'B-UX-04-design-briefs-guide',
    'M01 — UI/UX standards|||UI/UX standards': 'B01-ui-ux-standards',
    'M01 — API standards|||API standards': 'B01-api-standards',
    'M01 — Data standards|||Data standards': 'B01-data-standards',
    'M01 — Security|||Security engineering': 'B01-security-standards',
    'M01 — Observability|||Observability': 'B01-observability-standards',
    'M01 — Error handling|||Error handling': 'B01-error-handling-standards',
    'M01 — DevOps|||DevOps / CI-CD': 'B01-devops-standards',
    'M01 — AI/ML|||AI/ML lifecycle': 'B01-ai-ml-standards',
    'M02 — Constitution|||L1–L3 constitution templates': 'B02-constitution-template-l1',
    'M02 — Governance|||Governance anti-patterns': 'B02-governance-anti-patterns',
    'M05 — CI enforcement|||CI/CD enforcement gates': 'B05-ci-enforcement-gates',
    'M15 — Requirements|||Requirements phase (Phase 1)': 'B15-sdd-overview',
    'M15 — Design|||Design phase (Phase 2)': 'B15-speckit-workflow',
    'M15 + M08 — Code|||Code phase (Phase 3)': 'B08-sop-pr-review-ai',
    'M04 — Test|||Test phase (Phase 4)': 'B04-test-strategy-playbook',
    'M06 — Release|||Release phase (Phase 5)': 'B06-phase5-release-slides',
    'M03 — Spec templates|||Spec templates ×6': 'B03-spec-template-gallery',
    'M03 — Domain patterns|||Domain pattern catalog': 'B03-domain-patterns',
    'M08 — SOPs|||Bootstrap + onboarding SOPs': 'B08-sop-project-bootstrap',
    'M15 — SDD framework|||SDD framework (full)': 'B15-sdd-overview',
    'M07 — Training|||Role training ×6 modules': 'B07-training-developer',
    'M06 — Process|||Process & ceremony changes': 'B06-process-ceremony-changes',
    'M09 — Tooling|||Tooling setup guides': 'B09-tooling-speckit-setup',
    'M10 — Adoption|||Scaling & adoption': 'B10-adoption-pilot-playbook',
    'M11 — Risk|||Risk & mitigation': 'B11-risk-register',
    'M12 — Change mgmt|||Change management': 'B12-change-comms-plan',
    'M13 — Cost|||Cost framework': 'B13-cost-framework',
    'M14 — KPIs|||KPIs & measurement': 'B14-kpi-definitions',
  };
  return map[k] ?? null;
};

sdlcBody = addDataSlugs(sdlcBody, (mn, ct) => sdlcSlug(mn, ct));

writeFileSync(
  join(root, 'content/diagrams/sdlc-coverage-map.html'),
  wrapPage({
    title: 'SDLC coverage map — Engineering Excellence Portal',
    innerStyle: sdlcStyle,
    body: sdlcBody,
  }),
  'utf8',
);

const setupRaw = readFileSync(join(diagramSrc, 'setup_vs_operate_v3.html'), 'utf8');
const setupStyle = setupRaw.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? '';
let setupBody = setupRaw.replace(/^\s*<style>[\s\S]*?<\/style>\s*/, '');

const setupSlug = (mn, ct) => {
  const k = `${mn}|||${ct}`;
  const map = {
    'M02|||L1 org constitution': 'B02-constitution-template-l1',
    'M02|||L2 platform constitution': 'B02-constitution-template-l2',
    'M02|||L3 project constitution': 'B02-constitution-template-l3',
    'M01|||UI/UX standards': 'B01-ui-ux-standards',
    'M01|||API standards': 'B01-api-standards',
    'M01|||Security eng.': 'B01-security-standards',
    'M01|||Data standards': 'B01-data-standards',
    'M01|||Observability': 'B01-observability-standards',
    'M01|||DevOps / CI-CD': 'B01-devops-standards',
    'M01|||AI/ML lifecycle': 'B01-ai-ml-standards',
    'M01|||Testing standards': 'B04-test-strategy-playbook',
    'M-UX-01|||UX research & discovery': 'B-UX-01-ux-research-guide',
    'M-UX-02|||IA + wireframes': 'B-UX-02-ia-wireframing-guide',
    'M-UX-03|||AI-assisted UI design': 'B-UX-03-ai-ui-design-guide',
    'M-UX-04|||DesignBriefs folder': 'B-UX-04-design-briefs-guide',
    'M08|||Project bootstrap SOP': 'B08-sop-project-bootstrap',
    'M08|||Team onboarding SOP': 'B08-sop-onboarding',
    'M15|||Repo structure template': 'B15-repo-structure',
    'M03|||Spec templates ×6': 'B03-spec-template-gallery',
    'M03|||Domain pattern catalog': 'B03-domain-patterns',
    'M03|||Env config guide': 'B03-env-config',
    'M15|||/specify': 'B15-speckit-commands',
    'M15|||/clarify + /checklist': 'B15-speckit-commands',
    'M15|||/plan + /tasks': 'B15-speckit-commands',
    'M15|||/implement': 'B15-speckit-commands',
    'M04|||Test strategy playbook': 'B04-test-strategy-playbook',
    'M05|||CI/CD enforcement': 'B05-ci-enforcement-gates',
    'M08|||Deviation request template': 'B02-deviation-workflow',
    'M07|||Role training decks': 'B07-training-developer',
    'M08|||PR review SOP': 'B08-sop-pr-review-ai',
    'M04|||Test execution': 'B04-functional-testing',
    'M08|||Retrospective template': 'B08-tpl-retro',
    'M08|||Incident response SOP': 'B08-sop-incident-response',
  };
  return map[k] ?? null;
};

setupBody = addDataSlugs(setupBody, (mn, ct) => setupSlug(mn, ct));

writeFileSync(
  join(root, 'content/diagrams/setup-vs-operate.html'),
  wrapPage({
    title: 'Setup vs operate — Engineering Excellence Portal',
    innerStyle: setupStyle,
    body: setupBody,
  }),
  'utf8',
);

console.log('Wrote content/diagrams/sdlc-coverage-map.html');
console.log('Wrote content/diagrams/setup-vs-operate.html');
