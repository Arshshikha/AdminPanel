
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  
  useEffect(() => {
    const stored = localStorage.getItem("users");
    if (stored) {
      setUsers(JSON.parse(stored));
    } else {
      const initialUsers: User[] = [
        {
          id: 1,
          name: "Alice Johnson",
          email: "alice@example.com",
          role: "Admin",
          status: "Active",
          createdAt: "2025-09-01",
          updatedAt: "2025-09-01",
        },
        {
          id: 2,
          name: "Bob Smith",
          email: "bob@example.com",
          role: "Editor",
          status: "Inactive",
          createdAt: "2025-08-28",
          updatedAt: "2025-08-30",
        },
        {
          id: 3,
          name: "Charlie Brown",
          email: "charlie@example.com",
          role: "Viewer",
          status: "Active",
          createdAt: "2025-08-30",
          updatedAt: "2025-08-31",
        },
      ];
      setUsers(initialUsers);
      localStorage.setItem("users", JSON.stringify(initialUsers)); 
    }
  }, []);

  
  const handleToggleStatus = (id: number) => {
    const updated = users.map((user) =>
      user.id === id
        ? {
            ...user,
            status: user.status === "Active" ? "Inactive" : "Active",
            updatedAt: new Date().toISOString().split("T")[0],
          }
        : user
    );
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    toast.info("User status updated!");
  };

  const handleHistory = (id: number) => {
    const user = users.find((u) => u.id === id);
    if (user) {
      toast.info(`Showing history for ${user.name}`);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">User Management</h1>
        <Link
          to="/users/add"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Add User
        </Link>
      </div>

      <table className="w-full table-auto border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Role</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Created At</th>
            <th className="border px-4 py-2">Updated At</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="text-center">
              <td className="border px-4 py-2">{user.id}</td>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.email}</td>
              <td className="border px-4 py-2">{user.role}</td>
              <td
                className={`border px-4 py-2 font-semibold ${
                  user.status === "Active" ? "text-green-600" : "text-red-600"
                }`}
              >
                {user.status === "Active" ? "Publish" : "Unpublish"}
              </td>
              <td className="border px-4 py-2">{user.createdAt}</td>
              <td className="border px-4 py-2">{user.updatedAt}</td>
              <td className="border px-4 py-2 space-x-2">
                <Link
                  to={`/users/edit/${user.id}`}
                  className="px-2 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleToggleStatus(user.id)}
                  className={`px-2 py-1 rounded text-white ${
                    user.status === "Active"
                      ? "bg-red-500 hover:bg-red-600"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {user.status === "Active" ? "Unpublish" : "Publish"}
                </button>
                <button
                  onClick={() => handleHistory(user.id)}
                  className="px-2 py-1 bg-green-500 rounded hover:bg-green-700 text-white"
                >
                  History
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={8} className="text-center py-4 text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
