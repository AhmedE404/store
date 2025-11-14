import Link from 'next/link';

export default async function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl text-gray-600 mb-6">انت في الصفحة الرئيسية</p>
        <Link 
          href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
        >
          إلى صفحة المنتجات
        </Link>
        <Link 
          href="/todos"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
        >
          إلى صفحة ال todo
        </Link>
      </div>
    </div>
  );
}