import { useState, useEffect } from "react";
import Head from "next/head";
import Sidebar from "@/components/Sidebar";
import Link from "next/link";

export default function Dashboard() {
  const [stats, setStats] = useState({
    open: 0,
    inProgress: 0,
    resolved: 0,
    total: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ---------------- FETCH ISSUES AND CALCULATE STATS ---------------- */
  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(process.env.NEXT_PUBLIC_API_URL);

      if (!res.ok) throw new Error("Failed to fetch issues");

      const data = await res.json();
      const issues = Array.isArray(data) ? data : [];

      const openCount = issues.filter((i) => i.status === "Open").length;
      const inProgressCount = issues.filter(
        (i) => i.status === "In Progress"
      ).length;
      const resolvedCount = issues.filter((i) => i.status === "Resolved").length;
      const totalCount = issues.length;

      setStats({
        open: openCount,
        inProgress: inProgressCount,
        resolved: resolvedCount,
        total: totalCount,
      });
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard stats. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statItems = [
    { title: "Open Issues", count: stats.open, status: "Open" },
    { title: "In Progress", count: stats.inProgress, status: "In Progress" },
    { title: "Resolved Issues", count: stats.resolved, status: "Resolved" },
    { title: "Total Issues", count: stats.total, status: "All" },
  ];

  return (
    <>
      <Head>
        <title>IssueDesk | Dashboard</title>
      </Head>

      <Sidebar title="Dashboard" />

      <main className="pt-20 md:ml-64 px-6 bg-slate-100 min-h-screen">
        {error && (
          <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-md border">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading stats...</div>
        ) : (
          <>
            <p className="text-center text-gray-600 font-bold my-10">
              Quick glance at the status of your project issues
            </p>

            {/* Counter Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {statItems.map((item, index) => (
                <Link
                  key={index}
                  href={`/issues${
                    item.status !== "All"
                      ? `?status=${encodeURIComponent(item.status)}`
                      : ""
                  }`}
                  className="block bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition cursor-pointer"
                >
                  <h2 className="text-xl font-semibold text-slate-700 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-4xl font-bold text-slate-900">{item.count}</p>
                  <p className="mt-2 text-sm text-gray-500">Click to view</p>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
