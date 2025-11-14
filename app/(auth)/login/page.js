import Link from 'next/link';
export default function LoginPage() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-xl w-96">
      <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
         عودة للرئيسية
      </Link>
      <br/>
      <br/>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">تسجيل الدخول</h2>
      <form className="space-y-4">
        <input 
          type="email" 
          placeholder="البريد الإلكتروني"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input 
          type="password" 
          placeholder="كلمة المرور"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          دخول
        </button>
      </form>
    </div>
  );
}