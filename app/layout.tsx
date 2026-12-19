import type { Metadata } from 'next';
import './globals.css';
import { MotionProvider, ScrollKeyline } from '@/components/MotionPrimitives';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { UnderConstructionOverlay } from '@/components/UnderConstructionOverlay';

export const metadata: Metadata = {
  title: {
    default: 'Keyline Growth Partners Limited | Building People. Transforming Businesses. Driving Growth.',
    template: '%s | Keyline Growth Partners Limited',
  },
  description:
    'Keyline Growth Partners Limited is a strategic Human Resources and Business Consulting firm helping organisations attract exceptional talent, optimise workforce performance, strengthen operations, and achieve sustainable growth.',
  keywords: [
    'Keyline Growth Partners Limited',
    'Commercial Growth Partners Africa',
    'Commercial Growth Partner Africa',
    'Market Expansion Strategy Africa',
    'Sales Process Outsourcing SPO',
    'Sales Advisory Playbooks MSME',
    'Dr. Olumide Owoeye',
  ],
  openGraph: {
    title: 'Keyline Growth Partners Limited | Building People. Transforming Businesses. Driving Growth.',
    description:
      'Strategy, partnerships, and disciplined execution for businesses building sustainable growth across Africa.',
    url: 'https://keylinegroup.com.ng',
    siteName: 'Keyline Growth Partners Limited',
    locale: 'en_NG',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF7F2] text-[#121C32] antialiased selection:bg-[#F56900] selection:text-white flex flex-col">
        <MotionProvider>
          <div className="site-backdrop" aria-hidden="true" />
          <ScrollKeyline />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <UnderConstructionOverlay />
        </MotionProvider>
      </body>
    </html>
  );
}
