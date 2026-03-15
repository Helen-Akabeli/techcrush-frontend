import { ClientPageRoot } from "next/dist/client/components/client-page";
import "./globals.css";
import ClientShell from "./ClientShell";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CIA Todo App</title>
        <meta name="description" content="cia todo app" />
        <meta name="author" content="" />
      </head>
      <body
      >
        <ClientShell>
          {children}
        </ClientShell>
      </body>
    </html>
  );
}
