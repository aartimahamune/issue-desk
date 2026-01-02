import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import Sidebar from "@/components/Sidebar";
import { FiArrowLeft } from "react-icons/fi";

const EditIssuePage = () => {
  const router = useRouter();

  if (!router.isReady) return null;

  const { issueId } = router.query;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Open",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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

        setFormData({
          title: data.title || "",
          description: data.description || "",
          priority: data.priority || "Medium",
          status: data.status || "Open",
        });
      } catch {
        setError("Failed to load issue details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchIssue();
  }, [issueId]);

  /* ---------------- HANDLERS ---------------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}?issueId=${issueId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) throw new Error();

      router.push(`/issues/${issueId}`);
    } catch {
      setError("Failed to update issue. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- UI ---------------- */
  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar title="Edit Issue" />
        <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
          <div className="text-center py-20 text-gray-500">
            Loading issue details...
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar title="Edit Issue" />

      <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
        <div className="max-w-3xl mx-auto">
          {/* BACK BUTTON */}
          <button
            onClick={() => router.back()}
            className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition cursor-pointer"
          >
            <FiArrowLeft />
            Back
          </button>

          {/* ERROR */}
          {error && (
            <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-md border">
              {error}
            </div>
          )}

          {/* CARD */}
          <div className="bg-white rounded-xl shadow p-6 sm:p-8">
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-6">
              Edit Issue
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* TITLE */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Issue Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none focus:ring-2 focus:ring-black focus:outline-none"
                />
              </div>

              {/* PRIORITY + STATUS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-40 bg-slate-900 text-white px-6 py-2 rounded-md hover:bg-slate-800 transition cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "Updating..." : "Update Issue"}
                </button>

                <button
                  type="reset"
                  onClick={() =>
                    setFormData({
                      title: "",
                      description: "",
                      priority: "Medium",
                      status: "Open",
                    })
                  }
                  className="w-full sm:w-40 border border-gray-300 px-6 py-2 rounded-md text-slate-700 hover:bg-gray-100 transition cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default dynamic(() => Promise.resolve(EditIssuePage), { ssr: false });
