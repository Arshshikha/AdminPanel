import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface Subject {
  id: number;
  name: string;
  description: string;
  createdBy: string;
  createdAt: string;
  updatedAt?: string;
  status: string;
  isActive: boolean;
}

const AddSubject: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    createdBy: "",
    status: "Published",
    isActive: true,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "isActive" ? value === "true" : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) return alert("Name is required!");
    if (!formData.description.trim()) return alert("Description is required!");
    if (!formData.createdBy.trim()) return alert("Created By is required!");

    const stored: Subject[] = JSON.parse(localStorage.getItem("subjects") || "[]");
    const newId =
      stored.length > 0 ? Math.max(...stored.map((s) => s.id)) + 1 : 1;

    const newSubject: Subject = {
      id: newId,
      name: formData.name,
      description: formData.description,
      createdBy: formData.createdBy,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: formData.status,
      isActive: formData.isActive,
    };

    localStorage.setItem("subjects", JSON.stringify([...stored, newSubject]));

    toast.success("✅ Subject added successfully!");

    navigate("/subjects", { state: { updatedSubject: newSubject } });
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Add New Subject</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Subject Name"
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter Description "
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
            onClick={() => navigate("/subjects")}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Subject
          </button>
        </div>
      </form>
    </div> 
  );
};

export default AddSubject;







