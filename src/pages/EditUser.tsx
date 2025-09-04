// src/pages/EditUser.tsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  createdAt: string;
  updatedAt: string;
}

const EditUser: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);

  // ✅ Load user by ID from localStorage
  useEffect(() => {
    const storedUsers: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = storedUsers.find((u) => u.id === Number(id));

    if (foundUser) {
      setUser(foundUser);
    } else {
      toast.error("User not found!");
      navigate("/users");
    }
  }, [id, navigate]);

  // ✅ Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUser((prev) => (prev ? { ...prev, [name]: value } : null));
  };

  // ✅ Handle form submit (update localStorage)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (user) {
      const storedUsers: User[] = JSON.parse(localStorage.getItem("users") || "[]");

      const updatedUsers = storedUsers.map((u) =>
        u.id === user.id
          ? { ...user, updatedAt: new Date().toISOString().split("T")[0] }
          : u
      );

      localStorage.setItem("users", JSON.stringify(updatedUsers));

      toast.success(`User "${user.name}" updated successfully!`);
      navigate("/users");
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">Edit User</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        {/* Role */}
        <div>
          <label className="block font-medium mb-1">Role</label>
          <select
            name="role"
            value={user.role}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium mb-1">Status</label>
          <select
            name="status"
            value={user.status}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Submit + Cancel */}
        <div className="flex justify-end space-x-2 mt-4">
          <button
            type="button"
            onClick={() => navigate("/users")}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;
