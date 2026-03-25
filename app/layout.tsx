import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jersey Festival 2026',
  description: 'Tickets & Custom Jerseys - Jersey Festival Nairobi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://js.paystack.co/v1/inline.js" async></script>
      </head>
      <body>{children}</body>
    </html>
  );
}