import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DataTable from "../components/DataTable";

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
  chapterSlug?: string;
}

const STORAGE_KEY = "chaptersData";

const Chapters: React.FC = () => {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const navigate = useNavigate();

  const [chapters, setChapters] = useState<Chapter[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);

    // Dummy data
    const dummyData: Chapter[] = [
      {
        id: 1,
        categoryId: 101,
        chapterNumber: 1,
        chapterName: "Introduction to React",
        description: "Basics of React components, props, and state.",
        estimatedDuration: 45,
        status: "Published",
        createdBy: "Admin",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        chapterSlug: "intro-to-react",
      },
      {
        id: 2,
        categoryId: 101,
        chapterNumber: 2,
        chapterName: "React Hooks",
        description: "Understanding useState, useEffect, and custom hooks.",
        estimatedDuration: 60,
        status: "Unpublished",
        createdBy: "Admin",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        chapterSlug: "react-hooks",
      },
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyData));
    return dummyData;
  });

  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    // Keep chapters in sync with localStorage
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setChapters(JSON.parse(saved));
    }
  }, []);

  const handleEdit = (chapter: Chapter) => {
    navigate(`/chapters/edit/${chapter.id}`, { state: { chapter } });
  };

  const handleToggleStatus = (id: number) => {
    setChapters((prev) => {
      const newChapters = prev.map((ch) =>
        ch.id === id
          ? {
              ...ch,
              status: ch.status === "Published" ? "Unpublished" : "Published",
              updatedAt: new Date().toISOString(),
            }
          : ch
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newChapters));
      return newChapters;
    });
  };

  const handleViewQuestions = (id: number) => {
    navigate(`/questions/${id}`);
  };

  const handleAddChapter = () => {
    if (categoryId) {
      navigate(`/chapters/add/${categoryId}`);
    } else {
      alert("Select a category before adding a chapter!");
    }
  };

  const filteredChapters = chapters
    .filter(
      (ch) =>
        ch.chapterName.toLowerCase().includes(search.toLowerCase()) ||
        (ch.description?.toLowerCase().includes(search.toLowerCase()) ?? false)
    )
    .filter((ch) => (categoryId ? ch.categoryId === Number(categoryId) : true));

  const columns = [
    { key: "id", label: "ID" },
    { key: "categoryId", label: "Category" },
    { key: "chapterNumber", label: "Chapter No." },
    { key: "chapterName", label: "Name" },
    { key: "description", label: "Description" },
    { key: "estimatedDuration", label: "Duration (min)" },
    { key: "status", label: "Status" },
    { key: "createdBy", label: "Created By" },
  ];
   return (
 <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          Chapters {categoryId ? `(Category ${categoryId})` : ""}
        </h1>
        <div className="flex items-center space-x-6">
          <input
            type="text"
            placeholder="Search chapters..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-3 pr-3 py-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 "
            onClick={handleAddChapter}
          >
            + Add Chapter
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredChapters}
        actions={(row: Chapter) => (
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
              onClick={() => handleViewQuestions(row.id)}
            >
              Open Questions
            </button>
          </div>
        )}
      />
    </div>
   )
  }
  export default Chapters;
