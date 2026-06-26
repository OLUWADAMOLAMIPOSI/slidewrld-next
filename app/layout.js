import { Anton, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '../components/CartContext';
import { ToastProvider } from '../components/Toast';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton'
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains'
});

export const metadata = {
  title: 'SlideWrld',
  description: 'Slides built for ground that bites back.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body bg-ground text-bone overflow-x-hidden">
        <ToastProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
