import React, { useState } from "react";
import { toast } from "react-toastify";

const CategoryForm = ({ onAddCategory }) => {
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (categoryName && description) {
      await onAddCategory({ title: categoryName, description });
      setCategoryName("");
      setDescription("");
    }
  };

  return (
    <div className="bg-zinc-800/30 py-6 pb-8 px-8 rounded-lg shadow-sm mt-5 md:mt-0 md:mb-7">
      <h2 className="text-lg font-semibold text-white mb-8 frank">
        Add New Category
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="categoryName"
            className="block text-sm font-medium text-white/90 mb-2"
          >
            Category Name
          </label>
          <input
            type="text"
            id="categoryName"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="w-full px-3 py-2 bg-black1 border border-zinc-800/20 outline-[1px] outline-zinc-800 rounded-sm text-white/90"
            required
          />
        </div>
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-white/90 mb-2"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 bg-black1 border border-zinc-800/20 outline-[1px] outline-zinc-800 rounded-sm text-white/90"
            rows="3"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full px-3 py-[6.4px] text-[15px] bg-lime2 text-black1 font-semibold rounded-sm hover:bg-lime2/90 transition-colors duration-200"
        >
          Add Category
        </button>
      </form>
    </div>
  );
};

export default CategoryForm;
