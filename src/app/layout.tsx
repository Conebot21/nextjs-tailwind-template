import './globals.css';
import { ReactNode } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { theme } from '@/config/theme';

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body
        className="font-sans"
        style={{
          backgroundColor: theme.colors.background,
          color: theme.colors.text,
          fontFamily: theme.font.body,
        }}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}