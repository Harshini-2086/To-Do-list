import "./tokens.css";
import "./globals.css";

export const metadata = {
  title: "Case Notes",
  description: "Case Notes is a clear workspace for case records and investigative AI assistance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="ds-case-notes">{children}</body>
    </html>
  );
}
