import './globals.css';

export const metadata = {
  title: 'QuikApp Commerce - eCommerce Operating System',
  description: 'Launch your complete commerce business: Website, Mobile App, POS, CRM, and AI Studio from one single dashboard.',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
