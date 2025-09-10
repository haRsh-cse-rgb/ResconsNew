import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rescons Solutions Private Limited - Advanced Industrial Solutions',
  description: 'Leading provider of Gas Carburizing Software and advanced industrial technologies including Silicon Carbide and Boron Carbide production.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans bg-gray-900 text-white antialiased">
        {children}
      </body>
    </html>
  );
}