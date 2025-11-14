'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TodoPage({ params }) {
  const [todo, setTodo] = useState(null);
  const [title, setTitle] = useState('');
  const [editing, setEditing] = useState(false);
  const router = useRouter();

  useEffect(() => {
    params.then(p => {
      fetch(`/api/todos/${p.id}`)
        .then(res => res.json())
        .then(data => {
          setTodo(data);
          setTitle(data.title);
        });
    });
  }, [params]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const { id } = await params;
    
    await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...todo, title }),
    });
    
    setEditing(false);
    setTodo({ ...todo, title });
  };

  const handleDelete = async () => {
    if (!confirm('هل تريد حذف هذه المهمة؟')) return;
    
    const { id } = await params;
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    router.push('/todos');
  };

  if (!todo) return <div className="text-center py-20">جاري التحميل...</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Link href="/todos" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <ArrowLeft size={20} />
        العودة
      </Link>
      
      <div className="bg-white rounded-lg shadow p-6">
        {editing ? (
          <form onSubmit={handleUpdate} className="space-y-4">
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg text-2xl font-bold"
            />
            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                حفظ
              </button>
              <button 
                type="button"
                onClick={() => setEditing(false)} 
                className="bg-gray-300 px-4 py-2 rounded"
              >
                إلغاء
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1 className="text-2xl font-bold mb-4 text-gray-800">{todo.title}</h1>
            <div className="flex gap-4 mb-4">
              <span className={`px-3 py-1 rounded ${todo.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {todo.completed ? 'مكتملة' : 'قيد التنفيذ'}
              </span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                تعديل
              </button>
              <button 
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                حذف
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}