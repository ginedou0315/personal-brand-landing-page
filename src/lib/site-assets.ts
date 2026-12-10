// Repository-hosted assets work on Netlify and in Lovable.
export const portraitAsset = { url: "/images/ginelle-portrait.webp" } as const;
export const tindacoAsset = { url: "/images/tindaco-logo.webp" } as const;
export const advancedPython = { url: "/images/certifications/advanced-python.webp" } as const;
export const advancedWebDevelopment = { url: "/images/certifications/advanced-web-development.webp" } as const;
export const aiCertificate = { url: "/images/certifications/ai-certificate.webp" } as const;
export const basicWebDevelopment = { url: "/images/certifications/basic-web-development.webp" } as const;
export const dataAnalytics = { url: "/images/certifications/data-analytics.webp" } as const;
export const introToCoding = { url: "/images/certifications/intro-to-coding.webp" } as const;
export const introToPython = { url: "/images/certifications/intro-to-python.webp" } as const;
export const introToWebDevelopment = { url: "/images/certifications/intro-to-web-development.webp" } as const;
export const pythonAi = { url: "/images/certifications/python-ai.webp" } as const;
export const cvAsset = { url: "/files/Ginelle_Doubek_Website_CV.pdf" } as const;
export const siteAssets = { portraitAsset, tindacoAsset, advancedPython, advancedWebDevelopment, aiCertificate, basicWebDevelopment, dataAnalytics, introToCoding, introToPython, introToWebDevelopment, pythonAi, cvAsset } as const;

// KalenDaria booking app (Google Apps Script web app, github.com/ginedou0315/CalendarApp).
// Paste the "Web app URL" from Apps Script → Deploy here. Leave empty to show the "coming soon" note.
export const KALENDARIA_URL: string =
  "https://script.google.com/macros/s/AKfycbwc2WUN0Ppsa5LWzD2l5ytH7tGxE6QyF8A7FXkJ-aFR2NPDtStSoJGXSFF3So14N8BG/exec";
