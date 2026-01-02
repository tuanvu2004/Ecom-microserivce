"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { columns, UserColumnType } from "./columns";
import { DataTable } from "./data-table";

const UsersPage = () => {
  const { getToken } = useAuth();
  const [users, setUsers] = useState<UserColumnType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const token = await getToken();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}/users`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();
      setUsers(result.data || result); 
    } catch (error) {
      console.error("Lỗi khi tải danh sách người dùng:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteSuccess = (deletedIds: string[]) => {
    setUsers((prev) => prev.filter((u) => !deletedIds.includes(u.id)));
  };

  if (loading) return (
    <div className="flex items-center justify-center h-48 text-muted-foreground">
      Đang tải dữ liệu...
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-4 py-3 bg-secondary/50 rounded-lg border">
        <h1 className="font-bold text-lg text-secondary-foreground">
          Quản lý người dùng
        </h1>
        <div className="text-sm text-muted-foreground">
          Tổng số: {users.length} thành viên
        </div>
      </div>

      <DataTable
        columns={columns}
        data={users}
        onDeleteSuccess={handleDeleteSuccess}
      />
    </div>
  );
};

export default UsersPage;