import { useEffect, useState } from "react";
// Assumes index.css has @import "tailwindcss" (Standard v4 setup)
import "./App.css"; 
import { TodoProvider } from "./context";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {
  // ==========================================
  // LOGIC BLOCK (UNTOUCHED)
  // ==========================================
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [
      { ...todo, id: Date.now(), toggleComplete: false },
      ...prev,
    ]);
  };

  const updatedTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id));
  }

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo,
      ),
    );
  }

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos'))
    if (savedTodos && savedTodos.length > 0) {
      setTodos(savedTodos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])
  // ==========================================
  // END LOGIC BLOCK
  // ==========================================

  // ==========================================
  // UPDATED UI (TAILWIND V4 STYLING)
  // ==========================================
  return (
    <TodoProvider
      value={{ todos, addTodo, updatedTodo, deleteTodo, toggleComplete }}
    >
      {/* 1. Main Background: Updated to a sophisticated indigo gradient */}
      <div className="min-h-screen py-10 px-4 bg-[linear-gradient(135deg,var(--color-indigo-950),var(--color-slate-950))]">
        
        {/* 2. Glassmorphism Container: Transparent background, blur, and modern border */}
        <div className="w-full max-w-2xl mx-auto backdrop-blur-xl bg-white/5 shadow-2xl rounded-3xl p-8 border border-white/10 ring-1 ring-black/10 transition-all duration-300 hover:shadow-indigo-500/10">
          
          {/* 3. Gradient Heading: Replaced plain text with modern cyan-to-purple gradient */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 tracking-tighter bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
            Task Orchestrator
          </h1>
          
          {/* 4. Form Container: Improved separation */}
          <div className="mb-10 p-2 rounded-2xl bg-white/5 border border-white/10">
            <TodoForm />
          </div>
          
          {/* 5. Todo List Container: Standardized spacing */}
          <div className="flex flex-wrap gap-y-4">
            {todos.map((todo) => (
              /* A slight animation hint here would be good when items map in */
              <div key={todo.id} className="w-full transition-all duration-200">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;