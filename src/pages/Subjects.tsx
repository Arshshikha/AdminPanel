import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DataTable from "../components/DataTable";

interface Subject {
  id: number;
  name: string;
  description: string;
  createdBy: string;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

const STORAGE_KEY = "subjects";

const Subjects: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [search, setSearch] = useState<string>("");

 
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const dummy: Subject[] = [
        {
          id: 1,
          name: "Mathematics",
          description: "Basic math concepts",
          createdBy: "Admin",
          status: "Published",
          isActive: true,
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Physics",
          description: "Basic physics concepts",
          createdBy: "User 1",
          status: "Published",
          isActive: true,
          createdAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dummy));
      setSubjects(dummy);
    } else {
      setSubjects(JSON.parse(stored));
    }
  }, []);

  
  useEffect(() => {
    const updated = location.state?.updatedSubject as Subject | undefined;
    if (updated) {
      setSubjects((prev) => {
        const exists = prev.find((s) => s.id === updated.id);
        const newData = exists
          ? prev.map((s) => (s.id === updated.id ? updated : s))
          : [...prev, updated];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
        return newData;
      });
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const handleEdit = (subject: Subject) =>
    navigate(`/subjects/edit/${subject.id}`, { state: { subject } });

  const handleToggleStatus = (id: number) => {
    setSubjects((prev) => {
      const newData = prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "Published" ? "Unpublished" : "Published",
              isActive: s.status !== "Published",
              updatedAt: new Date().toISOString(),
            }
          : s
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      return newData;
    });
  };

  const handleAdd = () => navigate("/subjects/add");

  const handleViewCategories = (id: number) => {
    navigate(`/categories/${id}`);
  };

  const filtered = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "createdBy", label: "Created By" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Subjects</h1>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
                />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-3 py-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={handleAdd}
          >
            + Add Subject
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        actions={(row: Subject) => (
          <div className="flex space-x-2">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-700"
              onClick={() => handleEdit(row)}
            >
              Edit
            </button>
            <button
              className={`px-3 py-1 rounded text-white ${
                row.status === "Published" ? "bg-red-500" : "bg-blue-600"
              }`}
              onClick={() => handleToggleStatus(row.id)}
            >
              {row.status === "Published" ? "Unpublish" : "Publish"}
            </button>
            <button
              className="bg-yellow-300 text-black px-3 py-1 rounded hover:bg-yellow-500"
              onClick={() => handleViewCategories(row.id)}
            >
              Open Categories
            </button>
          </div>
        )}
      />
    </div>
  );
};

export default Subjects;
