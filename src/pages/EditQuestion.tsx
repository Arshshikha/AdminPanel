import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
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
  status: string;
  createdAt: string;
}

const STORAGE_KEY = "questionsData";

const EditQuestion: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { id } = useParams();

  const [formData, setFormData] = useState<Question | null>(null);

  // Load initial data safely
  useEffect(() => {
    if (state) {
      setFormData(state as Question);
    } else {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && id) {
        const questions: Question[] = JSON.parse(stored);
        const found = questions.find((q) => q.id === Number(id));
        if (found) setFormData(found);
        else {
          alert("Question not found!");
          navigate("/questions");
        }
      }
    }
  }, [state, id, navigate]);

  const handleChange = (field: keyof Question, value: any) => {
    if (!formData) return;
    setFormData({ ...formData, [field]: value });
  };

  const handleOptionChange = (index: number, value: string) => {
    if (!formData) return;
    const updated = [...formData.Options];
    updated[index] = value;
    setFormData({ ...formData, Options: updated });
  };

  const validateForm = (): boolean => {
    if (!formData) return false;

    if (!formData.QuestionNumber) {
      alert("Question Number is required!");
      return false;
    }
    if (!formData.QuestionText.trim()) {
      alert("Question Text is required!");
      return false;
    }
    if (formData.Options.some((opt) => !opt.trim())) {
      alert("All options must be filled!");
      return false;
    }
    if (
      formData.CorrectOptionIndex < 0 ||
      formData.CorrectOptionIndex >= formData.Options.length
    ) {
      alert("Please select a valid Correct Option Index!");
      return false;
    }
    if (!formData.Points) {
      alert("Points are required!");
      return false;
    }
    if (formData.difficulty < 1 || formData.difficulty > 5) {
      alert("Difficulty must be between 1 and 5!");
      return false;
    }
    if (!formData.CreatedBy.trim()) {
      alert("Created By is required!");
      return false;
    }
    if (!formData.status) {
      alert("Status is required!");
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!formData || !validateForm()) return;

    const stored = localStorage.getItem(STORAGE_KEY);
    let questions: Question[] = stored ? JSON.parse(stored) : [];

    questions = questions.map((q) =>
      q.id === formData.id ? { ...formData, createdAt: q.createdAt } : q
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));

    toast.success(" Question Updated Successfully!", {
      toastId: "question-toast",
    });

    setTimeout(() => {
      navigate("/questions", {
        state: { updatedQuestion: formData, actionType: "edit" },
      });
    }, 500);
  };

  if (!formData) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Edit Question</h2>

      <label className="block mb-1 font-medium">Question Number</label>
      <input
        type="number"
        value={formData.QuestionNumber}
        onChange={(e) => handleChange("QuestionNumber", +e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <label className="block mb-1 font-medium">Question Text</label>
      <textarea
        value={formData.QuestionText}
        onChange={(e) => handleChange("QuestionText", e.target.value)}
        className="w-full border p-2 mb-3 rounded"
        rows={3}
      />

      <label className="block mb-1 font-medium">Options</label>
      {formData.Options.map((opt, i) => (
        <input
          key={i}
          value={opt}
          onChange={(e) => handleOptionChange(i, e.target.value)}
          className="w-full border p-2 mb-2 rounded"
          placeholder={`Option ${i + 1}`}
        />
      ))}

      <label className="block mb-1 font-medium">Correct Option Index</label>
      <select
        value={formData.CorrectOptionIndex}
        onChange={(e) => handleChange("CorrectOptionIndex", +e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      >
        {formData.Options.map((_, i) => (
          <option key={i} value={i}>
            {`Option ${i + 1}`}
          </option>
        ))}
      </select>

      <label className="block mb-1 font-medium">Answer Explanation</label>
      <textarea
        value={formData.AnswerExplanation || ""}
        onChange={(e) => handleChange("AnswerExplanation", e.target.value)}
        className="w-full border p-2 mb-3 rounded"
        rows={2}
      />

      <label className="block mb-1 font-medium">Points</label>
      <input
        type="number"
        value={formData.Points}
        onChange={(e) => handleChange("Points", +e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <label className="block mb-1 font-medium">Difficulty (1–5)</label>
      <input
        type="number"
        min={1}
        max={5}
        value={formData.difficulty}
        onChange={(e) => handleChange("difficulty", +e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <label className="block mb-1 font-medium">Created By</label>
      <input
        type="text"
        value={formData.CreatedBy}
        onChange={(e) => handleChange("CreatedBy", e.target.value)}
        className="w-full border p-2 mb-3 rounded"
      />

      <label className="block mb-1 font-medium">Status</label>
      <select
        value={formData.status}
        onChange={(e) => handleChange("status", e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      >
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <div className="flex justify-end space-x-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="bg-gray-300 px-4 py-2 rounded"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default EditQuestion;
