import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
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

const EditChapter: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const chapter = location.state?.chapter as Chapter;

  if (!chapter) {
    return <div className="p-6 text-red-500">No chapter data found!</div>;
  }

  const [formData, setFormData] = useState({
    chapterName: chapter.chapterName,
    description: chapter.description || "",
    status: chapter.status,
    createdBy: chapter.createdBy || "",
    chapterNumber: chapter.chapterNumber || 1,
    estimatedDuration: chapter.estimatedDuration || 0,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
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

    
    const updatedChapter: Chapter = {
      ...chapter,
      chapterName: formData.chapterName,
      description: formData.description,
      status: formData.status,
      createdBy: formData.createdBy,
      chapterNumber: formData.chapterNumber,
      estimatedDuration: formData.estimatedDuration,
      updatedAt: new Date().toISOString(),
    };

    // ✅ update localStorage
    const savedChapters = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const newChapters = savedChapters.map((ch: Chapter) =>
      ch.id === updatedChapter.id ? updatedChapter : ch
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newChapters));

   
    toast.success("Chapter updated successfully!");

    
    navigate(`/chapters/${chapter.categoryId}`);
  };

return (


 <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Edit Chapter</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block mb-1 font-medium">Chapter Name</label>
        <input
          type="text"
          name="chapterName"
          value={formData.chapterName}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />

        <label className="block mb-1 font-medium">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          rows={3}
        />

        <label className="block mb-1 font-medium">Duration</label>
        <input
          type="number"
          name="estimatedDuration"
          value={formData.estimatedDuration}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />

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

        <label className="block mb-1 font-medium">Created By</label>
        <input
          type="text"
          name="createdBy"
          value={formData.createdBy}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />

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
)
}
export default EditChapter;