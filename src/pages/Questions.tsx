import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DataTable from "../components/DataTable";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Question {
  id: number;
  chapterId: number;
  QuestionNumber: number;
  QuestionText: string;
  Options: string[];
  CorrectOptionIndex: number;
  AnswerExplanation?: string;
  Points: number;
  difficulty: number;
  CreatedBy: string;
  createdAt: string;
  updatedAt: string;
  status: "Published" | "Unpublished" | "ACTIVE" | "INACTIVE";
  isActive?: boolean;
}

const STORAGE_KEY = "questionsData";

const dummyQuestions: Question[] = [
  {
    id: 1,
    chapterId: 101,
    QuestionNumber: 1,
    QuestionText: "What is 2 + 2?",
    Options: ["1", "2", "3", "4"],
    CorrectOptionIndex: 3,
    AnswerExplanation: "2 + 2 = 4",
    Points: 5,
    difficulty: 1,
    CreatedBy: "Admin1",
    createdAt: "2025-08-26",
    updatedAt: "2025-08-26",
    status: "Published",
  },
  {
    id: 2,
    chapterId: 102,
    QuestionNumber: 2,
    QuestionText: "Capital of France?",
    Options: ["Berlin", "London", "Paris", "Madrid"],
    CorrectOptionIndex: 2,
    AnswerExplanation: "Paris is the capital of France.",
    Points: 10,
    difficulty: 2,
    CreatedBy: "Admin2",
    createdAt: "2025-08-26",
    updatedAt: "2025-08-26",
    status: "Published",
  },
];

const Questions: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setQuestions(JSON.parse(stored));
    } else {
      setQuestions(dummyQuestions);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyQuestions));
    }
  }, []);

  useEffect(() => {
    const updatedQuestion = location.state?.updatedQuestion as Question | undefined;
    const actionType = location.state?.actionType as string | undefined;

    if (updatedQuestion) {
      setQuestions((prev) => {
        const exists = prev.find((q) => q.id === updatedQuestion.id);
        const newQuestions = exists
          ? prev.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q))
          : [...prev, updatedQuestion];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newQuestions));
        return newQuestions;
      });

      if (actionType === "add") {
        toast.success(" Question added successfully!", { toastId: "question-toast" });
      } else if (actionType === "edit") {
        toast.success(" Question updated successfully!", { toastId: "question-toast" });
      }

      navigate(location.pathname, { replace: true });
    }
  }, [location.state, location.pathname, navigate]);

  const handleToggleStatus = (id: number) => {
    setQuestions((prev) => {
      const newQuestions = prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "Published" ? "Unpublished" : "Published",
              isActive: s.status !== "Published",
              updatedAt: new Date().toISOString(),
            }
          : s
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newQuestions));
      return newQuestions;
    });
  };

  const handleAdd = () => {
    navigate("/questions/add");
  };

  const handleEdit = (row: Question) => {
    navigate(`/questions/edit/${row.id}`, { state: row });
  };

  const filteredQuestions = questions.filter(
    (q) =>
      q.QuestionText.toLowerCase().includes(search.toLowerCase()) ||
      q.Options.some((opt) => opt.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Questions</h1>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Search Question..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-3 pr-3 py-2 border rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Question
          </button>
        </div>
      </div>

      <DataTable
        data={filteredQuestions}
        columns={[
          { key: "id", label: "ID" },
          { key: "QuestionNumber", label: "Q. No." },
          { key: "QuestionText", label: "Question" },
          {
            key: "Options",
            label: "Options",
            render: (row: Question) =>
              row.Options?.length > 0 ? row.Options.join(", ") : "-",
          },
          {
            key: "CorrectOptionIndex",
            label: "Correct",
            render: (row: Question) =>
              row.Options?.[row.CorrectOptionIndex] ?? "-",
          },
          { key: "Points", label: "Points" },
          { key: "difficulty", label: "Difficulty" },
          { key: "CreatedBy", label: "Created By" },
          { key: "status", label: "Status" },
          { key: "createdAt", label: "Created At" },
        ]}
        actions={(row: Question) => (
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
          </div>
        )}
      />
    </div>
  );
};

export default Questions;

