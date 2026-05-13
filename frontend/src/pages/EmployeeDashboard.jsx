import { useState, useEffect } from "react";
import api from "../api/axios";

function EmployeeDashboard() {
  const [employeeData, setEmployeeData] = useState({
    name: "",
    email: "",
    role: "",
    allowedRooms: [],
  });
  const [accessLogs, setAccessLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEmployeeData();
  }, []);

  const fetchEmployeeData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("No authentication token found");
        return;
      }

      const response = await api.get("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setEmployeeData(response.data.user);
      setAccessLogs(response.data.accessLogs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load employee data");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-violet-500" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_30%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(15,23,42,0.82))]" />

      <div className="absolute left-10 top-10 h-28 w-28 rounded-full border border-cyan-400/20 bg-cyan-500/10 blur-sm" />
      <div className="absolute right-10 top-24 h-20 w-20 rounded-full border border-violet-400/20 bg-violet-500/10 blur-sm" />
      <div className="absolute left-6 bottom-20 h-16 w-16 rounded-full border border-lime-400/30 bg-lime-400/10 blur-sm" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-12 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between rounded-[36px] border border-white/10 bg-slate-900/90 p-8 shadow-[0_35px_120px_rgba(14,165,233,0.15)] backdrop-blur-xl">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Welcome back</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-white">
              {employeeData.name || "Employee"}
            </h1>
            <p className="mt-2 text-slate-400">{employeeData.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            Logout
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12c0-1.1.9-2 2-2h2V7c0-1.1.9-2 2-2s2 .9 2 2v3h2V7c0-1.1.9-2 2-2s2 .9 2 2v3h2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-8z" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Allowed Rooms</p>
            <p className="mt-2 text-3xl font-semibold text-white">
              {employeeData.allowedRooms?.length || 0}
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/20 text-violet-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Access Logs</p>
            <p className="mt-2 text-3xl font-semibold text-white">
              {accessLogs.length}
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-500/20 text-fuchsia-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 11V8a4 4 0 1 0-8 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <rect x="5" y="11" width="14" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Status</p>
            <p className="mt-2 text-3xl font-semibold text-green-400">Active</p>
          </div>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-slate-900/90 p-8 shadow-[0_35px_120px_rgba(14,165,233,0.15)] backdrop-blur-xl">
          <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600/20 text-violet-300">📋</span>
            Recent Access Logs
          </h2>

          {accessLogs.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-8 text-center">
              <p className="text-slate-400">No access logs yet. Start accessing authorized rooms.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-sm uppercase tracking-[0.2em] text-slate-400">
                    <th className="px-4 py-3">Room</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date & Time</th>
                  </tr>
                </thead>
                <tbody>
                  {accessLogs.map((log, idx) => (
                    <tr key={idx} className="border-b border-white/5 text-sm transition hover:bg-white/5">
                      <td className="px-4 py-3">{log.room?.roomName || "Unknown Room"}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          log.status === "GRANTED"
                            ? "bg-green-500/20 text-green-300"
                            : "bg-red-500/20 text-red-300"
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {employeeData.allowedRooms && employeeData.allowedRooms.length > 0 && (
          <div className="rounded-[36px] border border-white/10 bg-slate-900/90 p-8 shadow-[0_35px_120px_rgba(14,165,233,0.15)] backdrop-blur-xl">
            <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600/20 text-cyan-300">🔑</span>
              Your Authorized Rooms
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {employeeData.allowedRooms.map((room, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 transition hover:border-cyan-400/30 hover:bg-slate-950/50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Room</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {room.roomName || `Room ${idx + 1}`}
                      </p>
                    </div>
                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-300">
                      Accessible
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeDashboard;
