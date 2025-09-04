import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

interface Chapter {
  id: number;
  categoryId: number;
  chapterNumber?: number;
  chapterName: string;
  description?: string;
  estimatedDuration?: number;
  status: "ACTIVE" | "INACTIVE" | "Published" | "Unpublished";
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = "chaptersData";

const AddChapter: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    chapterName: "",
    description: "",
    status: "Published",
    createdBy: "",
    chapterNumber: 1,
    estimatedDuration: 0,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "estimatedDuration" || name === "chapterNumber"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
     

    if (!formData.chapterName.trim()) {
       return alert("Chapter Name is required!");
     
    }
    if (!formData.description.trim()) {
     return alert("Description is required!");
      
    }
    if (!formData.createdBy.trim()) {
      return alert("Created By is required!");
      
    }
    if (!formData.estimatedDuration || formData.estimatedDuration <= 0) {
      return alert("Estimated Duration must be greater than 0!");
     
    }

    const storedData = localStorage.getItem(STORAGE_KEY);
    let chapters: Chapter[] = storedData ? JSON.parse(storedData) : [];

    const newChapter: Chapter = {
      id: Date.now(),
      categoryId: Number(categoryId) || 0,
      chapterName: formData.chapterName,
      description: formData.description,
      status: formData.status as "Published" | "Unpublished",
      createdBy: formData.createdBy,
      chapterNumber: formData.chapterNumber,
      estimatedDuration: formData.estimatedDuration,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    chapters.push(newChapter);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chapters));

   
    toast.success("Chapter added successfully!");

    navigate(`/chapters/${categoryId}`);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Add Chapter</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block font-medium">Chapter Name</label>
        <input
          type="text"
          name="chapterName"
          value={formData.chapterName}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          placeholder="Enter Chapter Name"
        />

        <label className="block font-medium">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          placeholder="Enter Description"
        />

        <label className="block font-medium">Duration (min)</label>
        <input
          type="number"
          name="estimatedDuration"
          value={formData.estimatedDuration}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        />

        <label className="block font-medium">Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="Published">Published</option>
          <option value="Unpublished">Unpublished</option>
        </select>

        <label className="block font-medium">Created By</label>
        <input
          type="text"
          name="createdBy"
          value={formData.createdBy}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          placeholder="Enter Creator Name"
        />

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            className="bg-gray-300 px-4 py-2 rounded"
            onClick={() => navigate(`/chapters/${categoryId}`)}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Chapter
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddChapter;





