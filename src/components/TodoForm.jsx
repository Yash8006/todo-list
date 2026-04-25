import React, { useState } from 'react';
import { useTodo } from '../context';

function TodoForm() {
    const [todo, setTodo] = useState('');
    const { addTodo } = useTodo();

    // ==========================================
    // LOGIC BLOCK (UNTOUCHED)
    // ==========================================
    const add = (e) => {
        e.preventDefault();
        if (!todo) return;
        addTodo({ title: todo, completed: false });
        setTodo('');
    };
    // ==========================================

    return (
        <form onSubmit={add} className="flex group">
            {/* Input Field: Enhanced with glass effects and focus glow */}
            <input
                type="text"
                placeholder="What needs to be done?"
                className="w-full bg-white/5 border border-white/10 rounded-l-2xl px-5 py-4 outline-none transition-all duration-300 placeholder:text-white/30 text-white focus:bg-white/10 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />

            {/* Submit Button: Upgraded with a modern gradient and hover state */}
            <button 
                type="submit" 
                className="rounded-r-2xl px-8 py-4 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold shrink-0 transition-all duration-300 hover:from-cyan-400 hover:to-indigo-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95 border-y border-r border-white/10"
            >
                Add Task
            </button>
        </form>
    );
}

export default TodoForm;