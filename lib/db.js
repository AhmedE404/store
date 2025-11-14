// Mock Database مشترك
let todos = [
  { id: 1, title: 'تعلم Next.js', completed: false },
  { id: 2, title: 'عمل مشروع', completed: true },
  { id: 3, title: 'رفع على Vercel', completed: false },
];

export const getTodos = () => todos;

export const getTodoById = (id) => {
  return todos.find(t => t.id === parseInt(id));
};

export const addTodo = (todo) => {
  const newTodo = {
    id: Date.now(),
    title: todo.title,
    completed: false,
  };
  todos.push(newTodo);
  return newTodo;
};

export const updateTodo = (id, updates) => {
  const index = todos.findIndex(t => t.id === parseInt(id));
  if (index === -1) return null;
  
  todos[index] = { ...todos[index], ...updates };
  return todos[index];
};

export const deleteTodo = (id) => {
  const index = todos.findIndex(t => t.id === parseInt(id));
  if (index === -1) return false;
  
  todos.splice(index, 1);
  return true;
};