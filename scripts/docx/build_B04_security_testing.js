const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
} = docx;

const TEAL = '0D9488';
const TEAL_LIGHT = 'CCFBF1';
const TEAL_MID = '99F6E4';
const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC';
const SLATE_100 = 'F1F5F9';
const SLATE_200 = 'E2E8F0';
const SLATE_600 = '475569';
const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF';
const AMBER = 'D97706';
const AMBER_LIGHT = 'FEF3C7';
const RED = 'DC2626';
const RED_LIGHT = 'FEE2E2';

const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })],
      spacing: { after: 60 }
    }));
  }
  children.push(new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: TEAL },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL },
          left: { style: BorderStyle.SINGLE, size: 20, color: TEAL },
          right: { style: BorderStyle.SINGLE, size: 4, color: TEAL }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

function createRedCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: RED })],
      spacing: { after: 60 }
    }));
  }
  children.push(new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: RED_LIGHT, type: ShadingType.CLEAR, color: RED_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: RED },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: RED },
          left: { style: BorderStyle.SINGLE, size: 20, color: RED },
          right: { style: BorderStyle.SINGLE, size: 4, color: RED }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

function createAmberCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: AMBER })],
      spacing: { after: 60 }
    }));
  }
  children.push(new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: AMBER_LIGHT, type: ShadingType.CLEAR, color: AMBER_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          left: { style: BorderStyle.SINGLE, size: 20, color: AMBER },
          right: { style: BorderStyle.SINGLE, size: 4, color: AMBER }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const colWidths = headers.map(() => colWidth);
  const headerRow = new TableRow({
    children: headers.map(h => new TableCell({
      shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  });
  const dataRows = rows.map((row, idx) => new TableRow({
    children: row.map(cell => new TableCell({
      shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

function createCoverBlock(docId, title, subtitle) {
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        },
        margins: { top: 400, bottom: 400, left: 300, right: 300 },
        children: [
          new Paragraph({
            children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })],
            spacing: { after: 80 }
          }),
          new Paragraph({
            children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })],
            spacing: { after: 80 }
          }),
          new Paragraph({
            children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })]
          })
        ]
      })
    ]})]
  });
}

function h2(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 360, after: 200 }
  });
}

function h3(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })],
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 240, after: 120 }
  });
}

function body(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
    spacing: { after: 120 },
    alignment: AlignmentType.JUSTIFIED
  });
}

function bodyBold(label, text) {
  return new Paragraph({
    children: [
      new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }),
      new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })
    ],
    spacing: { after: 120 }
  });
}

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Security Testing Standards',
  description: 'Security testing standards covering OWASP Top 10, SAST/DAST integration, dependency scanning, secrets detection, and AI-generated code security review.',
  styles: {
    default: {
      document: {
        run: { font: 'Calibri', size: 22, color: SLATE_800 }
      }
    }
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'B04-SEC-TEST', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'v1.0 | Phase 2 | Module 04', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B04-SEC-TEST | Module 04: Test Automation Layer',
        'Security Testing Standards',
        'OWASP Top 10 coverage, SAST/DAST integration, dependency scanning, secrets detection, and AI-generated code security review'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the security testing standards for all product teams. Security testing is not a phase that happens at the end of development; it is a continuous activity integrated into every stage of the software delivery lifecycle. These standards establish the baseline for vulnerability detection, compliance verification, and secure coding validation.'),
      body('AI-generated code introduces amplified security risk because AI models can reproduce vulnerable patterns from training data without awareness of the security implications. All AI-generated code must undergo the same security scrutiny as human-written code, with additional automated checks for common AI-introduced vulnerabilities.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Principles
      h2('2. Principles'),
      bodyBold('P1 — Shift Left: ', 'Security testing starts at the specification phase. Threat models and security requirements must be defined before code is written.'),
      bodyBold('P2 — Defense in Depth: ', 'No single security test catches everything. Layer SAST, DAST, dependency scanning, and manual review for comprehensive coverage.'),
      bodyBold('P3 — Zero Trust for AI Code: ', 'AI-generated code is untrusted code. It must pass the same security gates as third-party library code, including dependency analysis and vulnerability scanning.'),
      bodyBold('P4 — Automate First: ', 'Every security check that can be automated must be automated. Manual penetration testing supplements automation but does not replace it.'),
      bodyBold('P5 — Fix Fast: ', 'Critical and high-severity vulnerabilities must be remediated within 48 hours. Medium-severity vulnerabilities must be fixed within 2 weeks.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. OWASP Top 10
      h2('3. OWASP Top 10 Coverage'),
      body('Every application must be tested against all OWASP Top 10 vulnerability categories. The following table defines the required testing approach for each category.'),

      createTable(
        ['OWASP Category', 'Test Approach', 'Automated Tool'],
        [
          ['A01: Broken Access Control', 'Role-based test matrix; test every endpoint with unauthorized roles', 'Custom integration tests + DAST'],
          ['A02: Cryptographic Failures', 'Verify TLS configuration, encryption at rest, key management', 'SSL Labs scan + SAST rules'],
          ['A03: Injection', 'SQL injection, NoSQL injection, OS command injection, XSS', 'SAST + DAST + parameterized query enforcement'],
          ['A04: Insecure Design', 'Threat modeling review; abuse case testing', 'Manual review + architecture analysis'],
          ['A05: Security Misconfiguration', 'Default credentials, open ports, verbose errors, CORS policy', 'Configuration scanner + DAST'],
          ['A06: Vulnerable Components', 'Dependency vulnerability scanning on every build', 'Snyk / Dependabot / npm audit'],
          ['A07: Authentication Failures', 'Brute force, credential stuffing, session management', 'DAST + custom auth test suite'],
          ['A08: Data Integrity Failures', 'Deserialization testing, CI/CD pipeline integrity', 'SAST + pipeline audit'],
          ['A09: Logging Failures', 'Verify security events are logged; no sensitive data in logs', 'Log analysis + SAST rules'],
          ['A10: SSRF', 'Server-side request forgery testing on all URL-accepting endpoints', 'DAST + custom SSRF test cases']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. SAST
      h2('4. Static Application Security Testing (SAST)'),
      body('SAST analyzes source code for security vulnerabilities without executing the application. It runs on every commit and blocks merges when critical issues are found.'),

      createTable(
        ['Requirement', 'Standard'],
        [
          ['Tool', 'SonarQube (primary) + Semgrep (supplemental) or equivalent'],
          ['Trigger', 'Every pull request; results visible in PR comments'],
          ['Blocking threshold', 'Zero critical or high severity findings; medium findings tracked as tech debt'],
          ['Custom rules', 'Organization-specific SAST rules for internal frameworks and patterns'],
          ['AI code rules', 'Additional rule set for common AI-generated anti-patterns (hardcoded secrets, unsafe deserialization, SQL string concatenation)'],
          ['False positive management', 'Documented suppression with justification; reviewed quarterly']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. DAST
      h2('5. Dynamic Application Security Testing (DAST)'),
      body('DAST tests running applications by sending malicious requests and analyzing responses. It catches vulnerabilities that SAST cannot detect, such as runtime configuration issues and authentication flaws.'),

      createTable(
        ['Requirement', 'Standard'],
        [
          ['Tool', 'OWASP ZAP (open source) or Burp Suite (commercial)'],
          ['Trigger', 'Nightly against staging environment; before every release'],
          ['Scope', 'All user-facing endpoints, API endpoints, and authentication flows'],
          ['Authenticated scanning', 'DAST must test with authenticated sessions for all user roles'],
          ['Blocking threshold', 'Critical findings block release; high findings require risk acceptance sign-off'],
          ['Report format', 'SARIF format for CI integration; HTML report for stakeholder review']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Dependency Scanning
      h2('6. Dependency Vulnerability Scanning'),
      body('Third-party dependencies are a major attack vector. Every project must scan dependencies for known vulnerabilities on every build.'),

      createTable(
        ['Requirement', 'Standard'],
        [
          ['Tool', 'Snyk, Dependabot, or npm audit (at minimum)'],
          ['Trigger', 'Every PR build + daily scheduled scan'],
          ['Blocking threshold', 'Critical CVEs block merge; no exceptions'],
          ['Remediation SLA', 'Critical: 48 hours; High: 1 week; Medium: 2 weeks; Low: next sprint'],
          ['License compliance', 'Scan for license compatibility; block copyleft licenses in proprietary code'],
          ['Transitive dependencies', 'Deep scan including all transitive dependencies, not just direct']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createRedCallout('Dependencies with known critical CVEs must never ship to production. The CI pipeline must block any build that introduces a dependency with an unpatched critical vulnerability.', 'Hard Gate: Critical CVEs'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Secrets Detection
      h2('7. Secrets Detection'),
      body('Secrets (API keys, passwords, tokens, certificates) must never appear in source code, configuration files, or commit history.'),

      createTable(
        ['Requirement', 'Standard'],
        [
          ['Pre-commit hook', 'GitLeaks or TruffleHog runs on every commit; blocks commits containing secrets'],
          ['CI scan', 'Full repository scan on every PR; alerts on any pattern match'],
          ['Historical scan', 'Quarterly scan of full git history for leaked secrets'],
          ['Rotation policy', 'Any detected secret must be rotated within 4 hours, even if the commit was reverted'],
          ['Secret management', 'Use vault (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault) for all secrets'],
          ['AI risk', 'AI models may generate placeholder secrets that look real; scan AI-generated code specifically for hardcoded credentials']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Penetration Testing
      h2('8. Penetration Testing'),
      body('Automated security testing catches known vulnerability patterns. Penetration testing by skilled security professionals finds novel vulnerabilities, business logic flaws, and chained attack paths that tools miss.'),

      createTable(
        ['Requirement', 'Standard'],
        [
          ['Frequency', 'Annual for all production applications; quarterly for high-risk applications'],
          ['Scope', 'Full application stack: web, API, mobile, infrastructure'],
          ['Provider', 'External third-party pen test firm; rotate providers every 2 years'],
          ['Methodology', 'OWASP Testing Guide v4 + PTES (Penetration Testing Execution Standard)'],
          ['Remediation tracking', 'All findings tracked in vulnerability management system with SLA'],
          ['Re-test', 'Critical and high findings must be re-tested after remediation']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. AI-Generated Code Security
      h2('9. AI-Generated Code Security Review'),
      body('AI-generated code presents unique security challenges. AI models reproduce patterns from training data, including insecure patterns, deprecated APIs, and vulnerable coding practices.'),

      createAmberCallout('AI-generated code must be treated as untrusted input. Apply the same security scrutiny you would give to code from an unknown open-source contributor.', 'AI Security Principle'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['AI Security Risk', 'Example', 'Mitigation'],
        [
          ['Hardcoded credentials', 'AI generates example API keys or passwords in code', 'Secrets detection pre-commit hook + SAST rule'],
          ['SQL injection', 'AI uses string concatenation instead of parameterized queries', 'SAST injection rules + integration test with malicious input'],
          ['Insecure deserialization', 'AI uses eval() or JSON.parse on untrusted input without validation', 'SAST rule + code review checklist item'],
          ['Missing input validation', 'AI skips validation assuming input is always valid', 'Schema validation middleware + fuzz testing'],
          ['Deprecated APIs', 'AI uses old, vulnerable library APIs from training data', 'Dependency scanning + deprecation linting rules'],
          ['Overly permissive CORS', 'AI generates CORS: * configuration', 'DAST + configuration review + SAST rule'],
          ['Missing rate limiting', 'AI does not add rate limiting to public endpoints', 'Architecture review checklist + DAST rate limit testing'],
          ['Logging sensitive data', 'AI logs full request bodies including PII or tokens', 'SAST log analysis rules + manual review']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. Quick Reference
      h2('10. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['OWASP', 'Test all Top 10 categories', 'No application ships without OWASP coverage'],
          ['SAST', 'Every PR; zero critical/high findings', 'SonarQube + Semgrep'],
          ['DAST', 'Nightly + pre-release', 'Authenticated scanning required'],
          ['Dependencies', 'Every build; critical CVEs block merge', 'Snyk or equivalent'],
          ['Secrets', 'Pre-commit hook + CI scan', 'Rotate within 4 hours if detected'],
          ['Pen testing', 'Annual minimum; quarterly for high-risk', 'External provider; rotate every 2 years'],
          ['AI code', 'Treat as untrusted; extra SAST rules', 'Same scrutiny as unknown open-source code'],
          ['Remediation SLA', 'Critical: 48h; High: 1wk; Medium: 2wk', 'Tracked in vulnerability management system']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 11. Enforcement
      h2('11. Enforcement'),
      body('Security testing standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['SAST Gate', 'Critical/high vulnerability findings in source code', 'Every PR merge gate'],
          ['Dependency Gate', 'Known CVEs in direct and transitive dependencies', 'Every PR merge gate'],
          ['Secrets Gate', 'Credentials, tokens, keys in code or config', 'Pre-commit hook + CI pipeline'],
          ['DAST Report', 'Runtime vulnerabilities in staging environment', 'Nightly + pre-release'],
          ['Pen Test Results', 'Novel vulnerabilities and business logic flaws', 'Annual / quarterly'],
          ['PR Review SOP', 'Security review checklist completed', 'Every PR touching auth, data, or API code']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Security test failures block deployment to production. There are no exceptions for critical vulnerabilities. Deviations for high-severity findings require CISO sign-off and a formal deviation request (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/testing/B04-security-testing.docx', buffer);
  console.log('Generated: content/testing/B04-security-testing.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
