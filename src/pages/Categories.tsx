
    import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import DataTable from "../components/DataTable";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

// Dummy categories
const dummyCategories: Category[] = [
  {
    id: 1,
    subjectId: 1,
    name: "Algebra",
    description: "Algebra basics",
    createdAt: "2025-08-25",
    updatedAt: "2025-08-26",
    status: "Published",
    createdBy: "Admin",
  },
  {
    id: 2,
    subjectId: 1,
    name: "Geometry",
    description: "Shapes and theorems",
    createdAt: "2025-08-24",
    updatedAt: "2025-08-25",
    status: "Unpublished",
    createdBy: "Admin",
  },
];

const Categories: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState<string>("");

  const saveCategories = (list: Category[]) => {
    const merged = [
      ...dummyCategories.filter((d) => !list.some((c) => c.id === d.id)),
      ...list,
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    return merged;
  };

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed: Category[] = JSON.parse(stored);
      setCategories(saveCategories(parsed));
    } else {
      setCategories(saveCategories([]));
    }
  }, []);

  
  useEffect(() => {
    const updatedCategory = location.state?.updatedCategory as Category | undefined;
    const successMessage = location.state?.successMessage as string | undefined;

    if (updatedCategory) {
      setCategories((prev) => {
        const exists = prev.find((c) => c.id === updatedCategory.id);
        const updatedList = exists
          ? prev.map((c) => (c.id === updatedCategory.id ? updatedCategory : c))
          : [...prev, updatedCategory];

        return saveCategories(updatedList);
      });

      if (successMessage) toast.success(successMessage);

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleEdit = (category: Category) => {
    navigate(`/categories/edit/${category.id}`, { state: { category } });
  };

  const handleUnpublish = (id: number) => {
    setCategories((prev) => {
      const updatedList = prev.map((c) =>
        c.id === id
          ? { ...c, status: "Unpublished", updatedAt: new Date().toISOString() }
          : c
      );
      return saveCategories(updatedList);
    });
    toast.info("Category unpublished!");
  };

  const handleViewChapters = (id: number) => {
    navigate(`/chapters/${id}`);
  };

  const handleAddCategory = () => {
    navigate("/categories/add", {
      state: { subjectId: subjectId ? Number(subjectId) : undefined },
    });
  };

  const filteredCategories = categories
    .filter(
      (cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase()) ||
        (cat.description?.toLowerCase().includes(search.toLowerCase()) ?? false)
    )
    .filter((cat) => (subjectId ? cat.subjectId === Number(subjectId) : true));

  const columns = [
    { key: "id", label: "Category ID" },
    { key: "subjectId", label: "Subject ID" },
    { key: "name", label: "Name" },
    { key: "description", label: "Description" },
    { key: "createdBy", label: "Created By" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          Categories {subjectId && `(Subject ${subjectId})`}
        </h1>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-3 pr-3 py-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 "
            onClick={handleAddCategory}
          >
            + Add Category
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredCategories}
        actions={(row) => (
          <div className="flex space-x-2">
            <button
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-700"
              onClick={() => handleEdit(row)}
            >
              Edit
            </button>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
              onClick={() => handleUnpublish(row.id)}
            >
              Unpublish
            </button>
            <button
              className="bg-yellow-300 text-black px-3 py-1 rounded hover:bg-yellow-500"
              onClick={() => handleViewChapters(row.id)}
            >
              Open Chapters
            </button>
          </div>
        )}
      />

    
       <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
};

export default Categories;
