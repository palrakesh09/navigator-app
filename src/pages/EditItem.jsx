import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("items")) || [];
    setItems(data);

    const found = data.find((i) => i.id === Number(id));
    setCurrent(found);
  }, [id]);

  const updateItem = (title) => {
    const updated = items.map((item) =>
      item.id === Number(id) ? { ...item, title } : item
    );

    localStorage.setItem("items", JSON.stringify(updated));
    navigate("/dashboard");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
        </button>
        <h1 className="text-3xl font-bold text-white tracking-tight">Edit Item</h1>
      </div>

      <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <p className="text-slate-400 mb-6 text-sm">Update the details of your item below.</p>
        {current ? (
          <ItemForm existing={current} onSave={updateItem} />
        ) : (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-cyan-500"></div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EditItem;