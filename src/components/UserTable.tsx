
import React from "react";
import { User } from "../data/users";

interface Props {
  users: User[];
  onEdit?: (user: User) => void;
  onDelete?: (id: number) => void;
}

const UserTable: React.FC<Props> = ({ users, onEdit, onDelete }) => {
  return (
    <table className="w-full border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 border">ID</th>
          <th className="p-2 border">Name</th>
          <th className="p-2 border">Email</th>
          <th className="p-2 border">Role</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Created At</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id} className="text-center">
            <td className="p-2 border">{user.id}</td>
            <td className="p-2 border">{user.name}</td>
            <td className="p-2 border">{user.email}</td>
            <td className="p-2 border">{user.role}</td>
            <td className="p-2 border">{user.status}</td>
            <td className="p-2 border">{user.createdAt}</td>
            <td className="p-2 border space-x-2">
              <button className="bg-blue-500 text-white px-2 py-1 rounded" onClick={() => onEdit?.(user)}>
                Edit
              </button>
              <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => onDelete?.(user.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;

