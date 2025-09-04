
export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Inactive";
  createdAt: string;
}

export const dummyUsers: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", createdAt: "2025-09-01" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Editor", status: "Inactive", createdAt: "2025-08-25" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Viewer", status: "Active", createdAt: "2025-08-30" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Editor", status: "Active", createdAt: "2025-09-01" },
];
