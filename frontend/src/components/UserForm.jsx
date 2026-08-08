import { useState, useEffect } from "react";
import Spinner from "./Spinner";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  role: "Viewer",
  status: "Active",
  department: "",
};

const roles = ["Admin", "Manager", "Editor", "Viewer"];
const statuses = ["Active", "Inactive"];

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  else if (form.name.trim().length < 2) errors.name = "Name must be at least 2 characters";

  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(form.email))
    errors.email = "Enter a valid email address";

  if (form.phone && !/^[+]?[\d\s\-().]{7,15}$/.test(form.phone))
    errors.phone = "Enter a valid phone number";

  return errors;
}

export default function UserForm({ editUser, onSubmit, onCancel, isLoading }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editUser) {
      setForm({
        name: editUser.name || "",
        email: editUser.email || "",
        phone: editUser.phone || "",
        role: editUser.role || "Viewer",
        status: editUser.status || "Active",
        department: editUser.department || "",
      });
    } else {
      setForm(initialForm);
    }
    setErrors({});
    setTouched({});
  }, [editUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.keys(form).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onSubmit(form);
  };

  const inputClass = (field) =>
    `input-field ${errors[field] && touched[field] ? "border-red-500 focus:ring-red-500" : ""}`;

  return (
    <div className="card p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-violet-600/15 border border-violet-500/20 rounded-xl flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5 text-violet-400">
              {editUser ? (
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round"/>
              ) : (
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M12.5 7a4 4 0 1 0-4-4 4 4 0 0 0 4 4zM20 8v6M23 11h-6" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              {editUser ? "Edit User" : "Create New User"}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {editUser ? "Update user information" : "Add a user to the system"}
            </p>
          </div>
        </div>
        {editUser && (
          <button
            onClick={onCancel}
            className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Full Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="John Doe"
              className={inputClass("name")}
            />
            {errors.name && touched.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="label">Email Address *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="john@example.com"
              className={inputClass("email")}
            />
            {errors.email && touched.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Phone & Department */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="+1 234 567 8900"
              className={inputClass("phone")}
            />
            {errors.phone && touched.phone && (
              <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="label">Department</label>
            <input
              type="text"
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="Engineering"
              className="input-field"
            />
          </div>
        </div>

        {/* Role & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="input-field"
            >
              {roles.map((r) => (
                <option key={r} value={r} className="bg-slate-800">
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="input-field"
            >
              {statuses.map((s) => (
                <option key={s} value={s} className="bg-slate-800">
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          {editUser && (
            <button type="button" onClick={onCancel} className="btn-secondary flex-1 justify-center">
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary flex-1 justify-center"
          >
            {isLoading ? (
              <>
                <Spinner size="sm" />
                {editUser ? "Saving..." : "Creating..."}
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  {editUser ? (
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z M17 21v-8H7v8 M7 3v5h8" strokeLinecap="round" strokeLinejoin="round"/>
                  ) : (
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  )}
                </svg>
                {editUser ? "Save Changes" : "Create User"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
