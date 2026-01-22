import React, { useState } from 'react';

const ModernTodo = () => {
  const [task, setTask] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (task.trim() !== "") {
      setItems([...items, { id: Date.now(), text: task, completed: false }]);
      setTask("");
    }
  };

  const toggleComplete = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    // Parent Container: Perfectly centers the card
    <div className="fixed inset-0 bg-[#0b1120] flex items-center justify-center p-4 overflow-hidden">
      
      {/* Animated Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>

      {/* Main Card */}
      <div className="relative w-full max-w-lg bg-[#1e293b]/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl p-6 md:p-10 transition-all">
        
        {/* Header Section */}
        <header className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-white mb-1">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Tasks</span>
            </h1>
            <p className="text-slate-400 text-sm font-medium">Keep track of your daily goals</p>
          </div>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md px-4 py-2 rounded-2xl">
            <span className="text-blue-400 text-xl font-bold">
              {items.filter(i => !i.completed).length}
            </span>
          </div>
        </header>

        {/* Input Group */}
        <div className="relative group mb-8">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addItem()}
            placeholder="What needs to be done?"
            className="w-full bg-slate-900/50 border border-slate-700/50 text-white rounded-2xl py-4 pl-6 pr-20 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all placeholder:text-slate-600"
          />
          <button
            onClick={addItem}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 text-white px-6 rounded-xl transition-all active:scale-95 font-bold shadow-lg shadow-blue-500/20"
          >
            Add
          </button>
        </div>

        {/* Task List Section */}
        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
          {items.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-3xl">
              <p className="text-slate-500 font-medium">Your list is currently empty.</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className={`group flex items-center justify-between p-4 rounded-2xl border transition-all duration-500 ${
                  item.completed 
                    ? 'bg-slate-900/20 border-transparent opacity-50 scale-[0.98]' 
                    : 'bg-slate-800/40 border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/60'
                }`}
              >
                <div 
                  className="flex items-center gap-4 flex-1 cursor-pointer" 
                  onClick={() => toggleComplete(item.id)}
                >
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                    item.completed ? 'bg-blue-500 border-blue-500' : 'border-slate-600 group-hover:border-blue-400'
                  }`}>
                    {item.completed && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-base font-medium transition-all duration-300 ${
                    item.completed ? 'text-slate-500 line-through' : 'text-slate-200'
                  }`}>
                    {item.text}
                  </span>
                </div>

                <button
                  onClick={() => deleteItem(item.id)}
                  className="md:opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}</style>
    </div>
  );
};

export default ModernTodo;