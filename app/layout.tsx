import type { Metadata } from 'next';
import {
  M_PLUS_Rounded_1c,
  Saira,
  Saira_Semi_Condensed,
} from 'next/font/google';
import './globals.css';

const saira = Saira({
  subsets: ['latin'],
  variable: '--font-saira',
  display: 'swap',
});

const sairaSemiCondensed = Saira_Semi_Condensed({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-saira-condensed',
  display: 'swap',
});

// Rounded Japanese-style UI font for the memory card dialog
const mplusRounded = M_PLUS_Rounded_1c({
  weight: ['500', '700', '800'],
  subsets: ['latin'],
  variable: '--font-mplus-rounded',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yudha Nugraha Syailendra - Software Engineer (Winning Eleven 10 Portfolio)',
  description: 'Portfolio Yudha Nugraha Syailendra, Fullstack Developer',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${saira.variable} ${sairaSemiCondensed.variable} ${mplusRounded.variable}`}
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) inject
          attributes into <body> before hydration; ignore those diffs here. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
