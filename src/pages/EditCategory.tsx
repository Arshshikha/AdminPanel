import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

interface Category {
  id: number;
  subjectId: number;
  name: string;
  description?: string;
  status: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

const EditCategory: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const category = location.state?.category as Category;

  if (!category) {
    return <div className="p-6 text-red-500">No category data found!</div>;
  }

  const [formData, setFormData] = useState({
    name: category.name,
    description: category.description || "",
    status: category.status,
    createdBy: category.createdBy || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Category Name field is empty!");
      return;
    }
    if (!formData.description.trim()) {
      alert("Description field is empty!");
      return;
    }
    if (!formData.status.trim()) {
      alert("Status field is empty!");
      return;
    }
    if (!formData.createdBy.trim()) {
      alert("Created By field is empty!");
      return;
    }

    const updatedCategory: Category = {
      ...category,
      name: formData.name,
      description: formData.description,
      status: formData.status,
      createdBy: formData.createdBy,
      updatedAt: new Date().toISOString(),
    };

    navigate(`/categories/${category.subjectId}`, {
      state: { updatedCategory, successMessage: "Category updated successfully!" },
    });
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Edit Category</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Category Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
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
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCategory;
