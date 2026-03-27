const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
} = docx;

// Design system colors (NO # prefix per CLAUDE.md)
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

// Constants
const PAGE_WIDTH = 9360; // Content width in DXA (8.5" - 2*0.75" margins)
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

// Helper: Create a callout box with left teal border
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

// Helper: Warning callout (amber)
function createWarningCallout(text, title) {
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

// Helper: Standard data table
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

// Helper: Cover block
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

// Helper: Section heading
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

// Build the document
const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Security Engineering Standards',
  description: 'Organization-level security engineering standards for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-SEC-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 1 | Module 01', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      // Cover block
      createCoverBlock(
        'B01-SEC-STD | Module 01: Organization-Level Standards',
        'Security Engineering Standards',
        'Authentication, authorization, encryption, secrets management, and secure coding standards for the enterprise'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level security engineering standards that apply to all software systems, services, and applications. It establishes mandatory security controls for authentication, authorization, input validation, encryption, secrets management, dependency scanning, and secure coding practices. All teams must integrate these standards into their development lifecycle from day one, not as an afterthought.'),
      body('Security is not a feature you add later. It is a cross-cutting concern that must be designed into every layer of the system: API endpoints, data storage, CI/CD pipelines, infrastructure, and operational processes. These standards align with OWASP Top 10, NIST 800-53, and CIS Benchmarks.'),

      // 2. Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Threat Modeling', 'Done once during design phase; rarely updated', 'Threat model embedded in spec.md; AI validates completeness during /specify'],
          ['Code Review', 'Manual security review by senior developer; bottleneck', 'AI-assisted 4-Lens review includes security lens; automated SAST in CI'],
          ['Dependency Scanning', 'Periodic manual audits; vulnerabilities discovered late', 'Automated scanning on every PR; AI suggests remediation in spec context'],
          ['Secrets Management', 'Ad-hoc; secrets occasionally committed to repos', 'Pre-commit hooks block secrets; CI gates enforce vault-only patterns'],
          ['Input Validation', 'Implemented inconsistently across teams', 'Validation rules defined in spec templates; generated code includes validation'],
          ['Security Testing', 'Penetration testing before release; expensive and late', 'Security test cases generated from spec; DAST runs in CI pipeline']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Defense in Depth: ', 'No single security control is sufficient. Layer multiple controls at every boundary: network, application, data, and identity. If one layer fails, the next layer must contain the breach. Every service must validate its own inputs regardless of upstream validation.'),
      bodyBold('P2 — Least Privilege: ', 'Grant only the minimum permissions required for a task. Service accounts, API tokens, database users, and IAM roles must follow least-privilege. Default to deny; explicitly grant access. Regularly audit and revoke unused permissions.'),
      bodyBold('P3 — Secure Defaults: ', 'Systems must be secure out of the box. Default configurations must enforce encryption, require authentication, disable debug endpoints, and reject malformed input. Developers must opt in to less-secure configurations, not opt out of secure ones.'),
      bodyBold('P4 — Shift Left Security: ', 'Integrate security into the earliest phases of development. Threat modeling during spec creation, SAST during coding, dependency scanning on every commit, and security test cases generated from specs. Catching vulnerabilities early costs 10x less than fixing them in production.'),
      bodyBold('P5 — Zero Trust: ', 'Never trust, always verify. Every request must be authenticated and authorized regardless of network location. Internal services must authenticate to each other. No implicit trust based on network boundaries, VPN status, or IP address.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Authentication'),
      body('All user-facing and service-to-service endpoints must enforce authentication. Anonymous access is permitted only for explicitly designated public endpoints (e.g., health checks, public content).'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Protocol', 'Use OAuth 2.0 with PKCE for user-facing apps; client credentials for service-to-service', 'Industry standard; supports token rotation and scoped access'],
          ['Token format', 'JWT for stateless validation; opaque tokens when token introspection is preferred', 'JWTs reduce auth server load; opaque tokens allow instant revocation'],
          ['Token storage', 'Never store tokens in localStorage; use httpOnly secure cookies or in-memory only', 'localStorage is accessible to XSS; cookies with httpOnly flag are safer'],
          ['Token lifetime', 'Access tokens: 15 minutes max; refresh tokens: 24 hours max with rotation', 'Short-lived tokens limit blast radius of token theft'],
          ['MFA', 'Require MFA for admin endpoints, production access, and sensitive operations', 'Passwords alone are insufficient; MFA blocks credential stuffing attacks'],
          ['Session invalidation', 'Support immediate session revocation via token blocklist or short TTL', 'Users must be able to revoke compromised sessions without waiting for expiry']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Authorization'),
      body('Authorization must be enforced at the application layer, not at the network layer alone. Every endpoint must check permissions before processing the request.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Model', 'Use RBAC (Role-Based Access Control) with optional ABAC (Attribute-Based) for fine-grained rules', 'RBAC is simple and auditable; ABAC handles complex multi-tenant scenarios'],
          ['Enforcement point', 'Check authorization in a middleware or decorator, not in business logic', 'Centralized enforcement prevents missed checks; easier to audit'],
          ['Resource-level', 'Verify the user owns or has access to the specific resource, not just the endpoint', 'Endpoint-level auth is insufficient; users must not access other users data'],
          ['Scope separation', 'Define granular scopes: resource:action (e.g., orders:read, orders:write)', 'Granular scopes enable least-privilege API token issuance'],
          ['Audit trail', 'Log all authorization decisions (grants and denials) with user ID and resource ID', 'Audit logs are required for incident investigation and compliance']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Input Validation'),
      body('All input from external sources must be validated before processing. This includes HTTP request bodies, query parameters, headers, file uploads, and data from message queues.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Validation approach', 'Use schema-based validation (JSON Schema, Zod, Joi) at the API boundary', 'Schema validation is declarative, testable, and catches malformed input early'],
          ['Allowlist over denylist', 'Validate against known-good patterns; reject everything else', 'Denylists are always incomplete; allowlists are secure by default'],
          ['Type coercion', 'Never silently coerce types; reject mismatched types with 400 error', 'Silent coercion hides bugs and can create injection vectors'],
          ['String limits', 'Enforce maximum length on all string inputs; default max 10,000 characters', 'Unbounded strings enable DoS via memory exhaustion and buffer overflow'],
          ['File uploads', 'Validate file type by magic bytes, not extension; enforce size limits; scan for malware', 'File extensions are trivially spoofed; magic byte validation is reliable'],
          ['SQL injection', 'Use parameterized queries exclusively; never concatenate user input into SQL', 'Parameterized queries prevent SQL injection by separating code from data']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Output Encoding'),
      body('All output rendered in user-facing contexts must be encoded to prevent injection attacks. This applies to HTML, JavaScript, CSS, URL, and JSON contexts.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['HTML context', 'HTML-entity-encode all user-supplied data before rendering in HTML', 'Prevents XSS by neutralizing script injection in HTML output'],
          ['JavaScript context', 'Use JSON.stringify for data embedded in script blocks; never use raw interpolation', 'Raw interpolation in JS contexts enables XSS via script injection'],
          ['URL context', 'URL-encode all user-supplied values in URLs and redirect targets', 'Prevents open redirect and parameter injection attacks'],
          ['API responses', 'Set Content-Type: application/json; never return user data as text/html', 'Incorrect content types can trigger browser XSS filters or enable sniffing attacks']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Secrets Management'),
      body('Secrets (API keys, database credentials, encryption keys, certificates) must never appear in source code, configuration files committed to version control, or logs.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Storage', 'Use a secrets vault (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault)', 'Centralized secrets management enables rotation, auditing, and access control'],
          ['Injection', 'Inject secrets via environment variables or vault sidecar at runtime; never bake into images', 'Build artifacts must be secret-free; secrets change independently of deployments'],
          ['Rotation', 'Rotate all secrets at least every 90 days; automate rotation where possible', 'Regular rotation limits blast radius of compromised credentials'],
          ['Pre-commit scanning', 'Run secret detection (gitleaks, truffleHog) as a pre-commit hook and CI gate', 'Catches accidental secret commits before they reach the repository'],
          ['Logging', 'Never log secrets, tokens, or credentials; mask sensitive fields in structured logs', 'Logs are widely accessible; secrets in logs are a common breach vector'],
          ['Access control', 'Restrict vault access by service identity; no shared credentials across services', 'Shared credentials make breach investigation and revocation impossible']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Dependency Scanning'),
      body('Third-party dependencies are a major attack surface. All projects must continuously scan dependencies for known vulnerabilities.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Scanning tool', 'Run Snyk, Dependabot, or npm audit on every PR and on a daily schedule', 'Known vulnerabilities in dependencies are the most common attack vector'],
          ['Severity thresholds', 'Block merge on critical/high CVEs; warn on medium; track low', 'Critical vulnerabilities must be addressed immediately; lower severity can be triaged'],
          ['License compliance', 'Block dependencies with copyleft licenses (GPL) in proprietary code', 'License violations create legal risk and may require open-sourcing proprietary code'],
          ['Lock files', 'Always commit lock files (package-lock.json, yarn.lock); verify integrity in CI', 'Lock files ensure reproducible builds and prevent supply chain substitution attacks'],
          ['Remediation SLA', 'Critical: 24 hours; High: 7 days; Medium: 30 days; Low: next release', 'Defined SLAs ensure vulnerabilities are tracked and remediated promptly']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 CORS Policy'),
      body('Cross-Origin Resource Sharing (CORS) must be configured explicitly. Never use wildcard origins in production.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Allowed origins', 'Explicitly list allowed origins; never use * in production', 'Wildcard CORS allows any website to make authenticated requests to your API'],
          ['Credentials', 'Set Access-Control-Allow-Credentials: true only for origins that need cookies', 'Credentials flag with wildcard origin is blocked by browsers but signals misconfiguration'],
          ['Methods', 'Restrict allowed methods to those actually used by the endpoint', 'Overly permissive methods increase attack surface'],
          ['Preflight caching', 'Set Access-Control-Max-Age to 3600 (1 hour) to reduce preflight requests', 'Reduces latency for cross-origin requests while maintaining security']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Content Security Policy (CSP) Headers'),
      body('All web applications must set Content Security Policy headers to prevent XSS, clickjacking, and data injection attacks.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['default-src', "Set default-src 'self' as baseline; explicitly allow external sources", "Restricts resource loading to same origin by default"],
          ['script-src', "Never use 'unsafe-inline' or 'unsafe-eval'; use nonce-based CSP", 'Inline scripts are the primary XSS vector; nonces allow only intended scripts'],
          ['frame-ancestors', "Set frame-ancestors 'self' to prevent clickjacking", 'Prevents your app from being embedded in malicious iframes'],
          ['Reporting', 'Enable report-uri or report-to for CSP violation monitoring', 'Violations in production indicate either attacks or misconfigurations to fix']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 API Security'),
      body('API-specific security controls complement authentication and authorization. These standards apply to all REST and GraphQL endpoints.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Rate limiting', 'Enforce rate limits per user/IP on all endpoints; stricter limits on auth endpoints', 'Prevents brute force, credential stuffing, and DoS attacks'],
          ['Request size', 'Limit request body size to 1MB default; 10MB for file upload endpoints', 'Unbounded request bodies enable DoS via memory exhaustion'],
          ['GraphQL depth', 'Limit query depth to 5 levels; limit query complexity scoring', 'Deep/complex GraphQL queries can exhaust server resources'],
          ['Sensitive data in URLs', 'Never include tokens, passwords, PII, or secrets in URL paths or query params', 'URLs are logged by proxies, browsers, and CDNs; sensitive data leaks'],
          ['HTTP headers', 'Set X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Strict-Transport-Security', 'Security headers prevent common browser-based attacks at no implementation cost']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 Data Encryption'),
      body('Data must be encrypted both in transit and at rest. Encryption is not optional for any system handling user data, PII, or business-critical information.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['In transit', 'TLS 1.2 minimum; TLS 1.3 preferred. HSTS enabled on all web endpoints', 'Prevents eavesdropping and man-in-the-middle attacks on network traffic'],
          ['At rest', 'AES-256 encryption for databases, file storage, and backups', 'Protects data if storage media is compromised or improperly decommissioned'],
          ['Key management', 'Use KMS (AWS KMS, Azure Key Vault) for encryption key management; never hardcode keys', 'Centralized key management enables rotation, auditing, and access control'],
          ['Certificate management', 'Automate certificate renewal (Let us Encrypt, ACM); monitor expiry with alerting', 'Expired certificates cause outages and can force users onto insecure connections'],
          ['Database connections', 'Require TLS for all database connections; disable unencrypted connections', 'Unencrypted database traffic exposes queries and data on the network'],
          ['Hashing', 'Use bcrypt or Argon2id for passwords; SHA-256 minimum for integrity checks', 'MD5 and SHA-1 are broken; bcrypt/Argon2id resist brute force via work factors']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.11 Session Management'),
      body('Session management controls how user sessions are created, maintained, and terminated. Weak session management is a top OWASP vulnerability.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Session IDs', 'Generate session IDs using CSPRNG with at least 128 bits of entropy', 'Predictable session IDs enable session hijacking via brute force'],
          ['Cookie flags', 'Set Secure, HttpOnly, SameSite=Strict on all session cookies', 'Prevents cookie theft via XSS, CSRF, and insecure transport'],
          ['Idle timeout', 'Terminate sessions after 30 minutes of inactivity; 8 hours maximum lifetime', 'Limits exposure from unattended sessions on shared devices'],
          ['Concurrent sessions', 'Limit concurrent sessions per user; notify on new login from unknown device', 'Detects credential compromise and limits attacker persistence'],
          ['Logout', 'Invalidate session server-side on logout; clear all client-side tokens and cookies', 'Client-side-only logout leaves the session valid for attackers']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.12 Security Event Logging'),
      body('Security-relevant events must be logged in a structured, tamper-resistant format for incident detection, investigation, and compliance.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Events to log', 'Auth success/failure, authorization denial, input validation failure, admin actions', 'These events are the primary signals for detecting attacks and policy violations'],
          ['Log format', 'Structured JSON with timestamp, event type, user ID, IP, resource, and outcome', 'Structured logs enable automated analysis, alerting, and correlation'],
          ['Sensitive data', 'Never log passwords, tokens, credit card numbers, or full SSNs', 'Logs are widely accessible; sensitive data in logs violates compliance requirements'],
          ['Retention', 'Retain security logs for at least 1 year; critical systems for 3 years', 'Regulatory requirements (SOC2, GDPR) mandate minimum retention periods'],
          ['Tamper resistance', 'Ship logs to a centralized SIEM; restrict write access to the log pipeline', 'Attackers modify local logs to cover tracks; centralized logs resist tampering'],
          ['Alerting', 'Configure real-time alerts for brute force, privilege escalation, and anomalous access', 'Detection speed directly correlates with breach containment effectiveness']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.13 AI-Generated Code Security Review'),
      body('AI-generated code requires additional security scrutiny. AI models can produce code with subtle vulnerabilities, hardcoded credentials, and insecure patterns that appear correct on the surface.'),
      createWarningCallout('AI-generated code must never be merged without human security review. AI models can hallucinate secure-looking patterns that contain critical vulnerabilities.', 'Warning: AI Code Security'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Mandatory review', 'All AI-generated code must pass the 4-Lens PR review with explicit security lens', 'AI frequently generates code with injection vulnerabilities, weak crypto, and missing auth checks'],
          ['Secrets in prompts', 'Never include real secrets, API keys, or credentials in AI prompts', 'AI providers may log prompts; real secrets in prompts are a data breach'],
          ['Dependency suggestions', 'Verify all AI-suggested dependencies exist and are not typosquatted packages', 'AI can hallucinate package names; typosquatting is a supply chain attack vector'],
          ['Crypto patterns', 'Reject AI-generated custom cryptography; use only standard library implementations', 'AI confidently generates broken crypto; always use vetted implementations'],
          ['SAST on AI code', 'Run static analysis on all AI-generated code before review; treat findings as blocking', 'SAST catches common patterns (SQL injection, XSS) that AI often introduces']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Good and Bad Examples
      h2('5. Good and Bad Examples'),
      h3('Authentication and Secrets'),
      createTable(
        ['Area', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Token storage', 'Store JWT in httpOnly secure cookie', 'Store JWT in localStorage', 'localStorage is accessible to any XSS attack on the page'],
          ['Secrets', 'Load DB password from vault at runtime', 'const DB_PASS = "p@ssw0rd" in config.js', 'Hardcoded secrets are committed to version control and visible to all developers'],
          ['API keys', 'Use scoped service account with orders:read only', 'Use admin API key for all services', 'Shared admin keys violate least privilege and make breach investigation impossible'],
          ['Password hashing', 'bcrypt.hash(password, 12)', 'md5(password)', 'MD5 is broken; bcrypt resists brute force via configurable work factor']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('Input Validation and Output Encoding'),
      createTable(
        ['Area', 'Good Example', 'Bad Example', 'Why'],
        [
          ['SQL queries', 'db.query("SELECT * FROM users WHERE id = $1", [userId])', 'db.query("SELECT * FROM users WHERE id = " + userId)', 'String concatenation enables SQL injection; parameterized queries prevent it'],
          ['HTML output', 'element.textContent = userInput', 'element.innerHTML = userInput', 'innerHTML executes scripts in user input; textContent safely escapes HTML'],
          ['URL redirect', 'Validate redirect URL against allowlist of domains', 'res.redirect(req.query.returnUrl)', 'Open redirect enables phishing by redirecting users to attacker-controlled sites'],
          ['File upload', 'Check magic bytes + enforce 5MB limit + malware scan', 'Check file extension only', 'Extensions are trivially spoofed; magic bytes verify actual file type']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Authentication', 'OAuth 2.0 + PKCE; JWT with 15-min TTL', 'Never store tokens in localStorage'],
          ['Authorization', 'RBAC + resource-level checks in middleware', 'Verify resource ownership, not just endpoint access'],
          ['Input validation', 'Schema-based allowlist validation at API boundary', 'Parameterized queries; never concatenate user input'],
          ['Output encoding', 'Context-appropriate encoding (HTML, JS, URL)', 'textContent over innerHTML; JSON.stringify in scripts'],
          ['Secrets', 'Vault-based storage; inject at runtime; rotate every 90 days', 'Pre-commit scanning blocks committed secrets'],
          ['Dependencies', 'Scan every PR; block on critical/high CVEs', 'Lock files committed and verified in CI'],
          ['CORS', 'Explicit origin allowlist; no wildcards in production', 'Restrict methods and credentials per endpoint'],
          ['CSP', "default-src 'self'; nonce-based script-src", "Never use 'unsafe-inline' or 'unsafe-eval'"],
          ['Encryption', 'TLS 1.2+ in transit; AES-256 at rest; KMS for keys', 'bcrypt/Argon2id for passwords; never MD5/SHA-1'],
          ['Sessions', 'CSPRNG IDs; httpOnly+Secure+SameSite cookies; 30-min idle timeout', 'Server-side invalidation on logout'],
          ['Logging', 'Structured JSON; centralized SIEM; never log secrets', 'Alert on brute force and privilege escalation'],
          ['AI code review', '4-Lens review with security lens; SAST before merge', 'Verify AI-suggested dependencies are not typosquatted']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('Security standards are enforced through multiple automated and manual mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Pre-commit hooks', 'Secret detection (gitleaks), file size limits, blocked patterns', 'Every commit (local developer machine)'],
          ['SAST (Static Analysis)', 'SQL injection, XSS, hardcoded secrets, insecure crypto, unsafe deserialization', 'CI pipeline on every PR'],
          ['Dependency scanning', 'Known CVEs in direct and transitive dependencies; license compliance', 'CI pipeline on every PR + daily scheduled scan'],
          ['DAST (Dynamic Analysis)', 'OWASP Top 10 vulnerabilities against running application', 'CI pipeline on staging deployments'],
          ['PR Review SOP', 'Security lens of 4-Lens review: auth, input validation, secrets, data exposure', 'Every PR touching security-sensitive code'],
          ['CI Enforcement Gates', 'CSP headers present, TLS configured, security headers set, no blocked patterns', 'Merge gate — blocks on violation'],
          ['Penetration Testing', 'Business logic flaws, authentication bypass, privilege escalation', 'Quarterly for critical systems; annually for all systems']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these security standards blocks merge via CI enforcement gates. Security deviations require a formal deviation request through the governance workflow (B02-deviation-workflow) with explicit risk acceptance sign-off from the security team.', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-security-standards.docx', buffer);
  console.log('Generated: content/standards/B01-security-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
