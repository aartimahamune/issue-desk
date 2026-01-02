import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Sidebar from "@/components/Sidebar";
import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";
import Link from "next/link";

export default function IssuesPage() {
  const router = useRouter();
  const { status } = router.query;

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    issueId: null,
  });

  /* ---------------- FETCH ISSUES ---------------- */
  const fetchIssues = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(process.env.NEXT_PUBLIC_API_URL);
      if (!res.ok) throw new Error();

      const data = await res.json();
      setIssues(Array.isArray(data) ? data : []);
    } catch {
      setError("Unable to load issues. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  useEffect(() => {
    if (status) setStatusFilter(status);
  }, [status]);

  /* ---------------- DELETE ISSUE ---------------- */
  const handleDelete = async () => {
    if (!deleteModal.issueId) return;

    try {
      setError("");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}?issueId=${deleteModal.issueId}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error();
      fetchIssues();
      setDeleteModal({ open: false, issueId: null });
    } catch {
      setError("Failed to delete issue. Please try again.");
    }
  };

  /* ---------------- HELPERS ---------------- */
  const statusStyles = {
    Open: "bg-red-50 text-red-700",
    "In Progress": "bg-yellow-50 text-yellow-800",
    Resolved: "bg-green-50 text-green-700",
  };

  const priorityStyles = {
    Low: "bg-slate-100 text-slate-600",
    Medium: "bg-blue-50 text-blue-700",
    High: "bg-purple-50 text-purple-700",
  };

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title?.toLowerCase().includes(search.toLowerCase()) ||
      issue.issueId?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || issue.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || issue.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  /* ---------------- UI ---------------- */
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar title="All Issues" />

      <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
        {/* FILTERS */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search issues..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="All">All Status</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="All">All Priority</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-md border">
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="text-center py-20 text-gray-500">
            Loading issues...
          </div>
        ) : (
          <>
            {/* MOBILE CARDS */}
            <div className="md:hidden grid gap-4">
              {filteredIssues.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
                  No issues found
                </div>
              ) : (
                filteredIssues.map((issue) => (
                  <div
                    key={issue.issueId}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-base font-semibold text-slate-800">
                          {issue.title}
                        </h3>
                        <p className="text-xs text-gray-500">
                          #{issue.issueId}
                        </p>
                      </div>

                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          statusStyles[issue.status]
                        }`}
                      >
                        {issue.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          priorityStyles[issue.priority]
                        }`}
                      >
                        Priority: {issue.priority}
                      </span>

                      <div className="flex gap-4">
                        <Link href={`/issues/${issue.issueId}`}>
                          <FiEye className="text-indigo-600 cursor-pointer hover:scale-110 transition" />
                        </Link>
                        <Link href={`/issues/${issue.issueId}/edit`}>
                          <FiEdit className="text-green-600 cursor-pointer hover:scale-110 transition" />
                        </Link>
                        <FiTrash2
                          className="text-red-600 cursor-pointer hover:scale-110 transition"
                          onClick={() =>
                            setDeleteModal({
                              open: true,
                              issueId: issue.issueId,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden md:block bg-white rounded-lg shadow overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-200 text-slate-700">
                  <tr>
                    <th className="px-4 py-3 text-left">ID</th>
                    <th className="pr-2 py-3 text-left">Title</th>
                    <th className="pl-2 py-3 text-center">Status</th>
                    <th className="px-4 py-3 text-center">Priority</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredIssues.map((issue) => (
                    <tr
                      key={issue.issueId}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="px-4 py-3">{issue.issueId}</td>
                      <td className="pr-2 py-3">{issue.title}</td>
                      <td className="pl-2 py-3 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            statusStyles[issue.status]
                          }`}
                        >
                          {issue.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {issue.priority}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-center gap-4">
                          <Link href={`/issues/${issue.issueId}`}>
                            <FiEye className="text-indigo-600 cursor-pointer" />
                          </Link>
                          <Link href={`/issues/${issue.issueId}/edit`}>
                            <FiEdit className="text-green-600 cursor-pointer" />
                          </Link>
                          <FiTrash2
                            className="text-red-600 cursor-pointer"
                            onClick={() =>
                              setDeleteModal({
                                open: true,
                                issueId: issue.issueId,
                              })
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ---------- DELETE CONFIRMATION MODAL ---------- */}
        {deleteModal.open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 max-w-sm w-full">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Confirm Deletion
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete this issue? This action cannot
                be undone.
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setDeleteModal({ open: false, issueId: null })}
                  className="px-4 py-2 rounded-md border border-gray-300 text-slate-700 hover:bg-gray-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
