import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface Category {
  id: number;
  subjectId: number;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  createdBy?: string;
}

const STORAGE_KEY = "categoriesData";

const AddCategory: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const passedSubjectId = location.state?.subjectId as number | undefined;

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Published",
    subjectId: passedSubjectId || 0,
    createdBy: "Admin",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "subjectId" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Category Name cannot be empty!");
      return;
    }
    if (!formData.description.trim()) {
      alert("Description field is empty!");
      return;
    }
    if (!formData.status.trim()) {
      alert("Status cannot be empty!");
      return;
    }
    if (!formData.createdBy.trim()) {
      alert("Created By cannot be empty!");
      return;
    }

    const stored: Category[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const newId = stored.length > 0 ? Math.max(...stored.map((c) => c.id)) + 1 : 1;

    const newCategory: Category = {
      id: newId,
      subjectId: formData.subjectId,
      name: formData.name,
      description: formData.description,
      status: formData.status,
      createdBy: formData.createdBy,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedCategories = [...stored, newCategory];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCategories));

    navigate(`/categories/${formData.subjectId}`, {
      state: { updatedCategory: newCategory, successMessage: "Category added successfully!" },
    });
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Add New Category</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Category Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Category Name "
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter Description"
            className="w-full border rounded px-3 py-2"
            rows={3}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}

            className="w-full border rounded px-3 py-2"
          >
            <option value="Published">Published</option>
            <option value="Unpublished">Unpublished</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Created By</label>
          <input
            type="text"
            name="createdBy"
            value={formData.createdBy}
            onChange={handleChange}
            placeholder="Enter Creator Name"
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <button
            type="button"
            className="bg-gray-300 px-4 py-2 rounded"
            onClick={() => navigate(`/categories/${formData.subjectId || ""}`)}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Category
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCategory;



