import type { Metadata } from 'next';
import { Amiri, Nunito } from 'next/font/google';
import './globals.css';

const amiri = Amiri({
  subsets: ['latin', 'arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://daarul-muslimaat.com'),
  title: 'Daarul Muslimaat - Female Qur\'aan Institute',
  description: 'Learn the Qur\'aan with structured classes for Muslim females. Online Qur\'aan memorization, Tajweed, and Islamic studies.',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'Daarul Muslimaat - Female Qur\'aan Institute',
    description: 'Learn the Qur\'aan with structured classes for Muslim females.',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Daarul Muslimaat Logo',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${amiri.variable} ${nunito.variable}`}>
      <body className="font-nunito text-gray-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
