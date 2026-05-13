import { useState, useEffect } from "react";
import api from "../api/axios";

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [users, setUsers] = useState([]);
  const [accessLogs, setAccessLogs] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccess: 0,
    grantedAccess: 0,
    deniedAccess: 0,
    totalRooms: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (!token) {
        setError("No authentication token found");
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };

      const [adminRes, usersRes, accessLogsRes, roomsRes] = await Promise.all([
        api.get("/auth/profile", { headers }).catch(() => ({ data: { user: {} } })),
        api.get("/admin/users", { headers }).catch(() => ({ data: { users: [] } })),
        api.get("/admin/accessLogs", { headers }).catch(() => ({ data: { logs: [] } })),
        api.get("/admin/rooms", { headers }).catch(() => ({ data: { rooms: [] } })),
      ]);

      setDashboardData(adminRes.data.user || {});
      const userList = usersRes.data.users || [];
      const logsList = accessLogsRes.data.logs || [];
      const roomsList = roomsRes.data.rooms || [];

      setUsers(userList);
      setAccessLogs(logsList);
      setRooms(roomsList);

      const grantedCount = logsList.filter((log) => log.status === "GRANTED").length;
      const deniedCount = logsList.filter((log) => log.status === "DENIED").length;

      setStats({
        totalUsers: userList.length,
        totalAccess: logsList.length,
        grantedAccess: grantedCount,
        deniedAccess: deniedCount,
        totalRooms: roomsList.length,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin data");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignRoom = async () => {
    if (!selectedUser || !selectedRoom) {
      alert("Please select both user and room");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await api.post(
        "/admin/assignRoom",
        { userId: selectedUser, roomId: selectedRoom },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Room assigned successfully");
      setShowAssignModal(false);
      setSelectedUser(null);
      setSelectedRoom(null);
      fetchAdminData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to assign room");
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
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-500" />
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_30%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(15,23,42,0.82))]" />

      <div className="absolute left-10 top-10 h-28 w-28 rounded-full border border-cyan-400/20 bg-cyan-500/10 blur-sm" />
      <div className="absolute right-10 top-24 h-20 w-20 rounded-full border border-violet-400/20 bg-violet-500/10 blur-sm" />
      <div className="absolute left-6 bottom-20 h-16 w-16 rounded-full border border-lime-400/30 bg-lime-400/10 blur-sm" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-12 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between rounded-[36px] border border-white/10 bg-slate-900/90 p-8 shadow-[0_35px_120px_rgba(14,165,233,0.15)] backdrop-blur-xl">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Admin Portal</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-white">
              {dashboardData.name || "Administrator"}
            </h1>
            <p className="mt-2 text-slate-400">{dashboardData.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            Logout
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Total Users</p>
            <p className="mt-2 text-3xl font-semibold text-white">{stats.totalUsers}</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/20 text-violet-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12c0-1.1.9-2 2-2h2V7c0-1.1.9-2 2-2s2 .9 2 2v3h2V7c0-1.1.9-2 2-2s2 .9 2 2v3h2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-8z" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Rooms</p>
            <p className="mt-2 text-3xl font-semibold text-white">{stats.totalRooms}</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 text-green-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Total Access</p>
            <p className="mt-2 text-3xl font-semibold text-white">{stats.totalAccess}</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 text-green-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Granted</p>
            <p className="mt-2 text-3xl font-semibold text-green-400">{stats.grantedAccess}</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20 text-red-300">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Denied</p>
            <p className="mt-2 text-3xl font-semibold text-red-400">{stats.deniedAccess}</p>
          </div>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-slate-900/90 p-8 shadow-[0_35px_120px_rgba(14,165,233,0.15)] backdrop-blur-xl">
          <div className="mb-6 flex gap-4 border-b border-white/10">
            {["overview", "users", "access", "rooms"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-4 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                  activeTab === tab
                    ? "border-b-2 border-cyan-500 text-cyan-300"
                    : "text-slate-400 hover:text-slate-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">System Statistics</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                  <p className="text-sm text-slate-400">Success Rate</p>
                  <p className="mt-2 text-2xl font-semibold text-green-300">
                    {stats.totalAccess > 0 ? ((stats.grantedAccess / stats.totalAccess) * 100).toFixed(1) : 0}%
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                  <p className="text-sm text-slate-400">Active Rooms</p>
                  <p className="mt-2 text-2xl font-semibold text-cyan-300">
                    {rooms.filter((r) => r.isActive).length}
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                  <p className="text-sm text-slate-400">Active Users</p>
                  <p className="mt-2 text-2xl font-semibold text-violet-300">
                    {users.filter((u) => u.isActive).length}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">User Management</h3>
                <button
                  onClick={() => setShowAssignModal(true)}
                  className="rounded-2xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
                >
                  + Assign Room
                </button>
              </div>

              {users.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-8 text-center">
                  <p className="text-slate-400">No users yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs uppercase tracking-[0.2em] text-slate-400">
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Rooms</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user._id} className="border-b border-white/5 transition hover:bg-white/5">
                          <td className="px-4 py-3 font-medium">{user.name}</td>
                          <td className="px-4 py-3 text-slate-400">{user.email}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-300">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300">
                              {user.allowedRooms?.length || 0}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              user.isActive ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                            }`}>
                              {user.isActive ? "Active" : "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "access" && (
            <div>
              <h3 className="mb-6 text-lg font-semibold text-white">Access Logs</h3>

              {accessLogs.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-8 text-center">
                  <p className="text-slate-400">No access logs yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs uppercase tracking-[0.2em] text-slate-400">
                        <th className="px-4 py-3">User</th>
                        <th className="px-4 py-3">Room</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accessLogs.map((log, idx) => (
                        <tr key={idx} className="border-b border-white/5 transition hover:bg-white/5">
                          <td className="px-4 py-3 font-medium">{log.user?.name || "Unknown"}</td>
                          <td className="px-4 py-3 text-slate-400">{log.room?.roomName || "Unknown"}</td>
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
          )}

          {activeTab === "rooms" && (
            <div>
              <h3 className="mb-6 text-lg font-semibold text-white">Room Management</h3>

              {rooms.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-8 text-center">
                  <p className="text-slate-400">No rooms available.</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {rooms.map((room) => (
                    <div
                      key={room._id}
                      className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 transition hover:border-cyan-400/30"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Room</p>
                          <p className="mt-2 text-lg font-semibold text-white">{room.roomName}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          room.isActive ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                        }`}>
                          {room.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <p className="mt-4 text-sm text-slate-400">
                        Roles: {room.allowedRoles?.join(", ") || "All"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[36px] border border-white/10 bg-slate-900 p-8 shadow-2xl">
            <h2 className="mb-6 text-2xl font-bold text-white">Assign Room to User</h2>

            <div className="mb-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">Select User</label>
                <select
                  value={selectedUser || ""}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full rounded-2xl border border-slate-600 bg-slate-800 px-4 py-2 text-white outline-none transition hover:border-cyan-400 focus:border-cyan-500"
                >
                  <option value="">Choose user...</option>
                  {users.map((user) => (
                    <option key={user._id} value={user._id}>
                      {user.name} ({user.role})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">Select Room</label>
                <select
                  value={selectedRoom || ""}
                  onChange={(e) => setSelectedRoom(e.target.value)}
                  className="w-full rounded-2xl border border-slate-600 bg-slate-800 px-4 py-2 text-white outline-none transition hover:border-cyan-400 focus:border-cyan-500"
                >
                  <option value="">Choose room...</option>
                  {rooms.map((room) => (
                    <option key={room._id} value={room._id}>
                      {room.roomName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowAssignModal(false)}
                className="flex-1 rounded-2xl border border-slate-600 px-4 py-3 font-semibold text-slate-300 transition hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignRoom}
                className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-3 font-semibold text-white transition hover:scale-105"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
