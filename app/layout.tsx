import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Noor | Portfolio",
  description: "Full Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Boxicons */}
        <link
          href="https://cdn.jsdelivr.net/npm/boxicons@2.0.5/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>

      <body>
        {children}

        {/* ScrollReveal */}
        <Script
          src="https://unpkg.com/scrollreveal"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
