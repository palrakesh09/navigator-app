import React, { useState } from "react";

function ItemForm({ onSave, existing }) {
  const [title, setTitle] = useState(existing?.title || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="relative grow">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full pl-10 pr-4 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all duration-200"
        />
      </div>

      <button 
        type="submit"
        disabled={!title.trim()}
        className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/20 disabled:shadow-none flex items-center gap-2"
      >
        <span>{existing ? "Update" : "Save"}</span>
      </button>
    </form>
  );
}

export default ItemForm;