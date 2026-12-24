import type { ReactNode } from "react";

export const metadata = { title: "Shopify Inbox reply drafter" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.5 system-ui", maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>{children}</body>
    </html>
  );
}
