import type { Metadata } from 'next';
import './globals.css';
import { MotionProvider, ScrollKeyline } from '@/components/MotionPrimitives';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Keyline Growth Partners Limited | Strategy, Partnership, Execution, Growth',
    template: '%s | Keyline Growth Partners Limited',
  },
  description:
    'Keyline Growth Partners Limited turns market complexity into sustainable growth through strategy, partnership, execution, and growth support across Africa.',
  keywords: [
    'Keyline Growth Partners Limited',
    'Strategy Partnership Execution Growth Africa',
    'Commercial Growth Partner Africa',
    'Market Expansion Strategy Africa',
    'Sales Process Outsourcing SPO',
    'Sales Advisory Playbooks MSME',
    'Dr. Olumide Owoeye',
  ],
  openGraph: {
    title: 'Keyline Growth Partners Limited | Building Strategic Partnership for Sustainable Growth',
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
          <ScrollKeyline />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
