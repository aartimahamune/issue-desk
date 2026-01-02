import { useState } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Sidebar from "@/components/Sidebar";

const CreateIssuePage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Open",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Generate issueId (simple + readable)
    const issueId = `ISS-${Date.now()}`;

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          issueId,
          ...formData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create issue");
      }

      // Success → go to issues list
      router.push("/issues");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>IssueDesk | Create Issue</title>
      </Head>

      <div className="flex min-h-screen bg-slate-100">
        <Sidebar title="Create Issue" />

        <main className="flex-1 pt-24 px-4 sm:px-6 md:ml-64">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow p-6 sm:p-8">
              <h1 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-6 text-center">
                Create New Issue
              </h1>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="mb-4 bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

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
                    className="w-full border border-gray-300 rounded-md px-3 py-2
                      focus:outline-none focus:ring-2 focus:ring-black"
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
                    required
                    rows={4}
                    className="w-full border border-gray-300 rounded-md px-3 py-2
                      focus:outline-none focus:ring-2 focus:ring-black resize-none"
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
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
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
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full sm:w-40 px-6 py-2 rounded-md text-white transition cursor-pointer
                      ${
                        loading
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-slate-900 hover:bg-slate-800"
                      }`}
                  >
                    {loading ? "Creating..." : "Create Issue"}
                  </button>

                  <button
                    type="reset"
                    disabled={loading}
                    onClick={() =>
                      setFormData({
                        title: "",
                        description: "",
                        priority: "Medium",
                        status: "Open",
                      })
                    }
                    className="w-full sm:w-40 border border-gray-300 px-6 py-2 rounded-md
                      text-slate-700 hover:bg-gray-100 transition cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default dynamic(() => Promise.resolve(CreateIssuePage), { ssr: false });
