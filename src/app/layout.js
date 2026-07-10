import './globals.css';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import BackgroundBlobs from '@/components/BackgroundBlobs';
import Footer from '@/components/Footer';
import PuppyAgentWrapper from '@/components/PuppyAgentWrapper';

export const metadata = {
  title: 'Nandita AK | AI & Data Science Student & UI/UX Designer',
  description: 'Portfolio of Nandita AK, AI & Data Science Student and UI/UX Designer from BIT Sathiyamangalam.',
}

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
