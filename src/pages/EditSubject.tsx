import React, { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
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

const EditSubject: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const existing = location.state?.subject as Subject | undefined;

  const [subject, setSubject] = useState<Subject>(
    existing || {
      id: Number(id),
      name: "",
      description: "",
      createdBy: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "Published",
      isActive: true,
    }
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setSubject({ ...subject, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!subject.name.trim()) return alert("Name is required!");
    if (!subject.description.trim()) return alert("Description is required!");
    if (!subject.createdBy.trim()) return alert("Created By is required!");

    const updated = { ...subject, updatedAt: new Date().toISOString() };

    const stored: Subject[] = JSON.parse(localStorage.getItem("subjects") || "[]");
    const newData = stored.map((s) => (s.id === updated.id ? updated : s));
    localStorage.setItem("subjects", JSON.stringify(newData));

    toast.success("✅ Subject updated successfully!");

    navigate("/subjects", { state: { updatedSubject: updated } });
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-6">Edit Subject</h1>

      <label className="block mb-1 font-medium">Subject Name:</label>
      <input
        type="text"
        name="name"
        value={subject.name}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-3"
      />

      <label className="block mb-1 font-medium">Description:</label>
      <textarea
        name="description"
        value={subject.description}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-3"
      />

      <label className="block mb-1 font-medium">Status:</label>
      <select
        name="status"
        value={subject.status}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-3"
      >
        <option value="Published">PUBLISH</option>
        <option value="Unpublished">UNPUBLISH</option>
      </select>

      <label className="block mb-1 font-medium">Created By:</label>
      <input
        type="text"
        name="createdBy"
        value={subject.createdBy}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-3"
      />

      <div className="flex justify-end space-x-2 mt-4">
        <button
          className="bg-gray-400 px-4 py-2 rounded"
          onClick={() => navigate("/subjects")}
        >
          Cancel
        </button>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={handleSave}
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default EditSubject;


