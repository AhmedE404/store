'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => {
        setTodos(data);
        setLoading(false);
      });
  }, []);

  const toggleComplete = async (todo) => {
    await fetch(`/api/todos/${todo.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...todo, completed: !todo.completed }),
    });
    
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  };

  const deleteTodo = async (id) => {
    if (!confirm('هل تريد حذف هذه المهمة؟')) return;
    
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  };

  if (loading) return <div className="text-center py-20 text-gray-800">جاري التحميل...</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">المهام</h1>
        <Link href="/todos/new" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          إضافة مهمة
        </Link>
      </div>
      
      <div className="bg-white rounded-lg shadow">
        {todos.length === 0 ? (
          <div className="p-8 text-center text-gray-500">لا توجد مهام</div>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className="p-4 border-b flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center gap-3 flex-1">
                <input 
                  type="checkbox" 
                  checked={todo.completed} 
                  onChange={() => toggleComplete(todo)}
                  className="w-5 h-5 cursor-pointer"
                />
                <Link href={`/todos/${todo.id}`} className="flex-1">
                  <span className={todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}>
                    {todo.title}
                  </span>
                </Link>
              </div>
              <button 
                onClick={() => deleteTodo(todo.id)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}