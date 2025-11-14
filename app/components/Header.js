import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800">
         الرئيسية
        </Link>
        <nav className="flex gap-4">
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            المنتجات
          </Link>
          <Link href="/todos" className="text-gray-600 hover:text-gray-900">
            المهام
          </Link>
          <Link href="/login" className="text-blue-600 hover:text-blue-700">
            تسجيل دخول
          </Link>
        </nav>
      </div>
    </header>
  );
}