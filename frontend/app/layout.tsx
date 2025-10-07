import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenArchive",
  description: "Created by Natan Yidnekachew",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
