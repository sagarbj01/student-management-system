import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userService } from "../services/userService";
import StatCard from "../components/StatCard";
import { PageLoader } from "../components/Spinner";

const icons = {
  total: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  active: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  inactive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  ),
  admin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-5 h-5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userService
      .getStats()
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="card p-6 bg-gradient-to-r from-violet-600/20 via-slate-900 to-slate-900 border-violet-500/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome back, Admin 👋
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Manage and monitor all your users from this dashboard.
            </p>
          </div>
          <Link to="/users" className="btn-primary w-fit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
            Add User
          </Link>
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <PageLoader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Total Users" value={stats?.total} icon={icons.total} color="violet" />
          <StatCard label="Active" value={stats?.active} icon={icons.active} color="emerald" />
          <StatCard label="Inactive" value={stats?.inactive} icon={icons.inactive} color="slate" />
          <StatCard label="Admins" value={stats?.admins} icon={icons.admin} color="amber" />
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-semibold text-white mb-1">Quick Actions</h3>
          <p className="text-slate-500 text-sm mb-4">Get started with common tasks</p>
          <div className="space-y-2">
            <Link
              to="/users"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors group"
            >
              <div className="w-8 h-8 bg-violet-600/15 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-4 h-4 text-violet-400">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M12.5 7a4 4 0 1 0-4-4 4 4 0 0 0 4 4zM20 8v6M23 11h-6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-200">Create New User</p>
                <p className="text-xs text-slate-500">Add a user to the system</p>
              </div>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              to="/users"
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors group"
            >
              <div className="w-8 h-8 bg-emerald-600/15 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-4 h-4 text-emerald-400">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-200">View All Users</p>
                <p className="text-xs text-slate-500">Browse, search & manage users</p>
              </div>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-white mb-1">About This App</h3>
          <p className="text-slate-500 text-sm mb-4">Tech stack & features</p>
          <div className="space-y-2.5">
            {[
              { label: "Frontend", value: "React + Vite + Tailwind CSS", color: "text-blue-400" },
              { label: "Backend", value: "Node.js + Express.js", color: "text-green-400" },
              { label: "Database", value: "MongoDB + Mongoose", color: "text-emerald-400" },
              { label: "API", value: "REST + Axios", color: "text-violet-400" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <span className="text-slate-500">{item.label}</span>
                <span className={`font-medium font-mono text-xs ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
