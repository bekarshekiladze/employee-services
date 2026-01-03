import { Metadata } from "next";

import "../../src/styles/main.scss";

export const metadata: Metadata = {
  title: "Employee Services",
  description:
    "Employee Services portal to manage employee data, support requests, and internal workflows.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
