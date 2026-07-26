import "./globals.css";

export const metadata = {
  title: "ScamShield Pakistan — AI Scam Checker",
  description:
    "Paste an SMS or WhatsApp message, or upload a screenshot, and get an instant AI scam risk score built for common Pakistani fraud patterns.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-ink-950 text-mist-100">{children}</body>
    </html>
  );
}
