import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Sidebar from "@/components/Sidebar";
import { FiArrowLeft } from "react-icons/fi";

export default function IssueDetailsPage() {
  const router = useRouter();
  const { issueId } = router.query;

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ---------------- FETCH ISSUE ---------------- */
  useEffect(() => {
    if (!issueId) return;

    const fetchIssue = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}?issueId=${issueId}`
        );

        if (!res.ok) throw new Error();

        const data = await res.json();
        setIssue(data);
      } catch {
        setError("Failed to load issue details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchIssue();
  }, [issueId]);

  /* ---------------- STATUS COLORS ---------------- */
  const statusColor = (status) => {
    switch (status) {
      case "Open":
        return "bg-red-100 text-red-700 border-red-200";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Resolved":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "";
    }
  };

  /* ---------------- LOADING STATE ---------------- */
  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar title="Issue Details" />
        <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
          <div className="text-center py-20 text-gray-500">
            Loading issue details...
          </div>
        </main>
      </div>
    );
  }

  /* ---------------- ERROR STATE ---------------- */
  if (error) {
    return (
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar title="Issue Details" />
        <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
          <div className="max-w-4xl mx-auto">
            <div className="text-center py-20 text-red-700">{error}</div>
            <button
              onClick={() => router.push("/issues")}
              className="mt-4 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition cursor-pointer"
            >
              <FiArrowLeft />
              Back to Issues
            </button>
          </div>
        </main>
      </div>
    );
  }

  /* ---------------- MAIN CONTENT ---------------- */
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar title="Issue Details" />

      <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
        <div className="max-w-4xl mx-auto">
          {/* BACK */}
          <button
            onClick={() => router.push("/issues")}
            className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition cursor-pointer"
          >
            <FiArrowLeft />
            Back to Issues
          </button>

          {/* MAIN CARD */}
          <div className="bg-white rounded-xl shadow">
            {/* HEADER */}
            <div className="border-b px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">
                  Issue ID: {issue.issueId || issue.id}
                </p>
                <h1 className="text-xl sm:text-2xl font-semibold text-slate-800">
                  {issue.title}
                </h1>
              </div>

              <span
                className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium border ${statusColor(
                  issue.status
                )}`}
              >
                {issue.status}
              </span>
            </div>

            {/* CONTENT */}
            <div className="px-6 sm:px-8 py-6 space-y-8">
              {/* META INFO */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-xs text-slate-500 mb-1">Priority</p>
                  <p className="font-semibold text-slate-800">
                    {issue.priority}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-xs text-slate-500 mb-1">Created On</p>
                  <p className="font-semibold text-slate-800">
                    {issue.createdAt}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-xs text-slate-500 mb-1">Current Status</p>
                  <p className="font-semibold text-slate-800">
                    {issue.status}
                  </p>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div>
                <h2 className="text-sm font-semibold text-slate-700 mb-2">
                  Description
                </h2>
                <div className="bg-slate-50 rounded-lg p-4 text-slate-700 leading-relaxed">
                  {issue.description}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
