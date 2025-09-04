import React, { useState, useEffect } from "react";
import DataTable from "../components/DataTable";

interface AuditLog {
  id: number;
  createdAt: string;  // coming from DB
  user: string;
  actionType: string;
  entity: string;
  details: string;
  ipAddress?: string;
  status: "Success" | "Failed";
}

const dummyAuditLogs: AuditLog[] = [
  {
    id: 1,
    createdAt: "2025-08-26 10:15:23",
    user: "Admin1",
    actionType: "LOGIN",
    entity: "Auth",
    details: "User Admin1 logged in successfully",
    ipAddress: "192.168.0.1",
    status: "Success",
  },
  {
    id: 2,
    createdAt: "2025-08-26 11:02:11",
    user: "Admin2",
    actionType: "UPDATE",
    entity: "Category",
    details: "Updated category name from 'Math' to 'Mathematics'",
    ipAddress: "192.168.0.5",
    status: "Success",
  },
  {
    id: 3,
    createdAt: "2025-08-26 11:45:32",
    user: "Admin3",
    actionType: "DELETE",
    entity: "Chapter",
    details: "Deleted chapter ID 5",
    ipAddress: "10.0.0.2",
    status: "Failed",
  },
];

const AuditLogs: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 👉 For now just show dummy data
    setTimeout(() => {
      setLogs(dummyAuditLogs);
      setLoading(false);
    }, 500); // fake loading delay
  }, []);

  const columns = [
    { key: "id", label: "Log ID" },
    { key: "createdAt", label: "Date & Time" },
    { key: "user", label: "User/Admin" },
    { key: "actionType", label: "Action Type" },
    { key: "entity", label: "Entity" },
    { key: "details", label: "Details" },
    { key: "ipAddress", label: "IP Address" },
    { key: "status", label: "Status" },
  ];

  if (loading) return <div className="p-6">Loading logs...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Audit Logs</h1>
      <DataTable columns={columns} data={logs} />
    </div>
  );
};

export default AuditLogs;
