'use client'

export default function Error({ error, reset }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold text-red-600 mb-4">حدث خطأ!</h2>
      <button 
        onClick={() => reset()}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        حاول مرة أخرى
      </button>
    </div>
  );
}