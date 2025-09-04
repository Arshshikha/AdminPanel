

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

const AddQuestion: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Question>({
    id: Date.now(),
    chapterId: 1,
    QuestionNumber: 1,
    QuestionText: "",
    Options: ["", "", "", ""],
    CorrectOptionIndex: 0,
    AnswerExplanation: "",
    Points: 1,
    difficulty: 1,
    CreatedBy: "",
    status: "Published",
    createdAt: new Date().toISOString(),
  });

  const handleChange = (field: keyof Question, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleOptionChange = (index: number, value: string) => {
    const updated = [...formData.Options];
    updated[index] = value;
    setFormData({ ...formData, Options: updated });
  };

  const validateForm = () => {
    if (!formData.QuestionNumber) return "Question Number is empty!";
    if (!formData.QuestionText.trim()) return "Question Text is empty!";
    if (formData.Options.some((opt) => !opt.trim()))
      return "All Options must be filled!";
    if (!formData.CreatedBy.trim()) return "Created By is empty!";
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    const questions = stored ? JSON.parse(stored) : [];
    questions.push(formData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));

    toast.success("Question Added Successfully!", { toastId: "question-toast" });

    navigate("/questions", {
      state: { updatedQuestion: formData, actionType: "add" },
    });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Add New Question</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Question Number</label>
          <input
            type="number"
            value={formData.QuestionNumber}
            onChange={(e) => handleChange("QuestionNumber", +e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Question Text</label>
          <textarea
            value={formData.QuestionText}
            onChange={(e) => handleChange("QuestionText", e.target.value)}
            placeholder="Enter Question "
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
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
        </div>

        <div>
          <label className="block mb-1 font-medium">Correct Option</label>
          <select
            value={formData.CorrectOptionIndex}
            onChange={(e) => handleChange("CorrectOptionIndex", +e.target.value)}
            className="w-full border p-2 rounded"
          >
            {formData.Options.map((_, i) => (
              <option key={i} value={i}>
                {i + 1}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Points</label>
          <input
            type="number"
            value={formData.Points}
            onChange={(e) => handleChange("Points", +e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Difficulty (1–5)</label>
          <input
            type="number"
            min={1}
            max={5}
            value={formData.difficulty}
            onChange={(e) => handleChange("difficulty", +e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option>Published</option>
            <option>Unpublished</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Created By</label>
          <input
            type="text"
            value={formData.CreatedBy}
            onChange={(e) => handleChange("CreatedBy", e.target.value)}
            placeholder="Enter Creator Name"
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            className="bg-gray-300 px-4 py-2 rounded"
            onClick={() => navigate("/questions")}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Question
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddQuestion;



