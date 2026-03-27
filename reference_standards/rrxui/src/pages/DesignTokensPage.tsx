export default function DesignTokensPage() {
  const cssTokens = `/* RRDS Design Tokens - CSS Custom Properties */
:root {
  /* Primary */
  --rrds-navy: #002F6C;
  --rrds-blue: #005EB8;
  --rrds-light-blue: #E6F0FA;

  /* Accent */
  --rrds-green: #78BE20;
  --rrds-light-green: #DFF2BF;

  /* Neutral */
  --rrds-white: #FFFFFF;
  --rrds-light-gray: #F5F7FA;
  --rrds-medium-gray: #6B7280;
  --rrds-dark-gray: #1F2937;
  --rrds-black: #000000;

  /* Semantic */
  --rrds-success: #78BE20;
  --rrds-warning: #F59E0B;
  --rrds-error: #DC2626;

  /* Spacing (8px grid) */
  --rrds-space-1: 4px;
  --rrds-space-2: 8px;
  --rrds-space-3: 12px;
  --rrds-space-4: 16px;
  --rrds-space-6: 24px;
  --rrds-space-8: 32px;
  --rrds-space-12: 48px;
  --rrds-space-16: 64px;

  /* Border Radius */
  --rrds-radius-sm: 2px;
  --rrds-radius-md: 6px;
  --rrds-radius-lg: 8px;
  --rrds-radius-full: 9999px;

  /* Typography */
  --rrds-font-family: "Inter", "Segoe UI", "Roboto", sans-serif;
  --rrds-font-size-xs: 12px;
  --rrds-font-size-sm: 14px;
  --rrds-font-size-base: 16px;
  --rrds-font-size-lg: 18px;
  --rrds-font-size-xl: 20px;
  --rrds-font-size-2xl: 24px;
  --rrds-font-size-3xl: 30px;
  --rrds-font-size-4xl: 36px;

  /* Shadows */
  --rrds-shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --rrds-shadow-md: 0 4px 6px rgba(0,0,0,0.07);
  --rrds-shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
}`;

  const jsonTokens = JSON.stringify({
    color: {
      primary: { navy: "#002F6C", blue: "#005EB8", lightBlue: "#E6F0FA" },
      accent: { green: "#78BE20", lightGreen: "#DFF2BF" },
      neutral: { white: "#FFFFFF", lightGray: "#F5F7FA", mediumGray: "#6B7280", darkGray: "#1F2937", black: "#000000" },
      semantic: { success: "#78BE20", warning: "#F59E0B", error: "#DC2626" },
    },
    spacing: { 1: "4px", 2: "8px", 3: "12px", 4: "16px", 6: "24px", 8: "32px", 12: "48px", 16: "64px" },
    borderRadius: { sm: "2px", md: "6px", lg: "8px", full: "9999px" },
    typography: {
      fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
      fontSize: { xs: "12px", sm: "14px", base: "16px", lg: "18px", xl: "20px", "2xl": "24px", "3xl": "30px", "4xl": "36px" },
    },
  }, null, 2);

  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Design Tokens</h1>
      <p className="rrds-page-subtitle">
        Tokens define the visual language of RRDS. Available in CSS custom properties and JSON format.
      </p>

      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">CSS Variables</h2>
        <div className="rrds-card">
          <pre className="rrds-code overflow-x-auto text-xs leading-relaxed whitespace-pre">{cssTokens}</pre>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">JSON Tokens</h2>
        <div className="rrds-card">
          <pre className="rrds-code overflow-x-auto text-xs leading-relaxed whitespace-pre">{jsonTokens}</pre>
        </div>
      </div>
    </div>
  );
}
