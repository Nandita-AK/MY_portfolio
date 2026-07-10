import './globals.css';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import BackgroundBlobs from '@/components/BackgroundBlobs';
import Footer from '@/components/Footer';
import PuppyAgentWrapper from '@/components/PuppyAgentWrapper';

export const metadata = {
  title: 'Nandita AK | AI & Data Science Student & UI/UX Designer',
  description: 'Portfolio of Nandita AK, AI & Data Science Student and UI/UX Designer from BIT Sathiyamangalam.',
  icons: {
    icon: '/image.png',
  },
  openGraph: {
    title: 'Nandita AK | Portfolio',
    description: 'AI & Data Science Student and UI/UX Designer',
    url: 'https://nandita-ak-portfolio.vercel.app', // Update this once you deploy
    siteName: 'Nandita AK Portfolio',
    images: [
      {
        url: '/image.png',
        width: 800,
        height: 600,
        alt: 'Nandita AK - AI & Data Science Student',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        <CustomCursor />
        <PuppyAgentWrapper />
        <BackgroundBlobs />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
