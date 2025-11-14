import { NextResponse } from 'next/server';
import { getTodoById, updateTodo, deleteTodo } from '@/lib/db';

export async function GET(request, { params }) {
  const { id } = await params;
  const todo = getTodoById(id);
  
  if (!todo) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  
  return NextResponse.json(todo);
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  
  const updated = updateTodo(id, body);
  
  if (!updated) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  
  return NextResponse.json(updated);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const deleted = deleteTodo(id);
  
  if (!deleted) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  
  return NextResponse.json({ message: 'Deleted successfully' });
}
