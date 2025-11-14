import './globals.css';

export const metadata = {
  title: 'متجر المنتجات',
  description: 'Next.js Demo Project',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}