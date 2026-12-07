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
    'Keyline Growth Partners Limited is a Nigerian sales outsourcing firm recruiting, deploying, and managing field sales executives, telesales agents, and merchandisers across all six geopolitical zones of Nigeria.',
  keywords: [
    'Keyline Growth Partners Limited',
    'Sales Outsourcing Nigeria',
    'Field Sales Management Nigeria',
    'Telesales Outsourcing Lagos',
    'Merchandising & Retail Execution Nigeria',
    'Sales Process Outsourcing SPO',
    'Sales Advisory Playbooks MSME',
    'Dr. Olumide Owoeye',
  ],
  openGraph: {
    title: 'Keyline Growth Partners Limited | Building Strategic Partnership for Sustainable Growth',
    description:
      'Disciplined, auditable sales execution across all six geopolitical zones of Nigeria. Field Sales, Telesales, SPO, Merchandising, and Sales Advisory.',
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
