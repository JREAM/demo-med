import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Patient Assessment',
  description: 'Simple patient assessment.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' data-theme='autumn'>
      <body>{children}</body>
    </html>
  );
}
