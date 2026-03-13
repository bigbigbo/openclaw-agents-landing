import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw Agents on This Mac | 本机 OpenClaw 智能体",
  description:
    "A polished bilingual landing page describing the OpenClaw agents, DevOps layer, gateway, Feishu/chat surfaces, and local workspace running on this Mac.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
