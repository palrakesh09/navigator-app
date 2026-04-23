import React, { useState, useEffect } from "react";
import ItemForm from "../components/ItemForm";
import ItemCard from "../components/ItemCard";

function Dashboard() {
  const [items, setItems] = useState([]);

  // LOAD
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("items"));
    if (data) setItems(data);
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  // CREATE
  const addItem = (title) => {
    setItems([{ id: Date.now(), title }, ...items]);
  };

  // DELETE
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Manage your items and track your progress.</p>
      </div>

      <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-xl mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Add New Item</h2>
        <ItemForm onSave={addItem} />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          Your Items
          <span className="bg-cyan-500/20 text-cyan-400 py-0.5 px-2 rounded-full text-xs font-bold">
            {items.length}
          </span>
        </h2>
        
        {items.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800">
            <svg className="mx-auto h-12 w-12 text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-slate-300">No items</h3>
            <p className="mt-1 text-sm text-slate-500">Get started by creating a new item above.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} onDelete={deleteItem} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;