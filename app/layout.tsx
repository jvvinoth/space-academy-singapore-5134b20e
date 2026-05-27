import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Space Academy Singapore | World-Class Space Science Education for Students',
  description: 'Space science learning website for students. Empowering students worldwide with comprehensive space science curriculum, interactive learning experiences, and real-world applications from industry professionals.',
  keywords: 'space science, astronomy, space education, STEM education, space academy, astrophysics, aerospace education',
  openGraph: {
    title: 'Space Academy Singapore',
    description: 'World-class space science education for students worldwide',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
