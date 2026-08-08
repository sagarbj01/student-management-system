import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { userService } from "../services/userService";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";
import ConfirmModal from "../components/ConfirmModal";

const LIMIT = 8;

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [editUser, setEditUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [page, setPage] = useState(1);

  // Debounced fetch
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = { search, page, limit: LIMIT };
      if (filterRole !== "All") params.role = filterRole;
      if (filterStatus !== "All") params.status = filterStatus;
      const res = await userService.getUsers(params);
      setUsers(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error(err.message || "Failed to fetch users");
    } finally {
      setIsLoading(false);
    }
  }, [search, page, filterRole, filterStatus]);

  // Debounce on search
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchUsers();
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetchUsers();
  }, [page, filterRole, filterStatus]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editUser) {
        await userService.updateUser(editUser._id, formData);
        toast.success("User updated successfully!");
        setEditUser(null);
      } else {
        await userService.createUser(formData);
        toast.success("User created successfully!");
      }
      fetchUsers();
    } catch (err) {
      toast.error(err.message || "Operation failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await userService.deleteUser(deleteTarget._id);
      toast.success(`${deleteTarget.name} has been deleted`);
      setDeleteTarget(null);
      // Go back a page if last item on page was deleted
      if (users.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchUsers();
      }
    } catch (err) {
      toast.error(err.message || "Failed to delete user");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* User Form */}
      <UserForm
        editUser={editUser}
        onSubmit={handleSubmit}
        onCancel={() => setEditUser(null)}
        isLoading={isSubmitting}
      />

      {/* User Table */}
      <UserTable
        users={users}
        isLoading={isLoading}
        pagination={{ ...pagination, page }}
        search={search}
        onSearchChange={handleSearchChange}
        onPageChange={setPage}
        onEdit={setEditUser}
        onDelete={setDeleteTarget}
        filterRole={filterRole}
        onFilterRole={(v) => { setFilterRole(v); setPage(1); }}
        filterStatus={filterStatus}
        onFilterStatus={(v) => { setFilterStatus(v); setPage(1); }}
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        userName={deleteTarget?.name}
        isLoading={isDeleting}
      />
    </div>
  );
}
