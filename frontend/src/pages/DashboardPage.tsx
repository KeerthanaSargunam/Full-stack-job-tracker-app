import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import type { Job, JobFormData, JobStatus, JobType } from "../types";

const statuses: JobStatus[] = ["Applied", "Interview", "Offer", "Rejected"];
const jobTypes: JobType[] = ["Full-time", "Part-time", "Contract", "Internship", "Remote"];

const emptyForm: JobFormData = {
  company: "",
  position: "",
  status: "Applied",
  location: "",
  jobType: "Full-time",
  appliedDate: new Date().toISOString().split("T")[0],
  notes: ""
};

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [formData, setFormData] = useState<JobFormData>(emptyForm);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const { data } = await api.get("/jobs");
      setJobs(data);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const updateField = (field: keyof JobFormData, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingJobId(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!formData.company.trim() || !formData.position.trim()) {
      setError("Company and position are required.");
      return;
    }

    try {
      if (editingJobId) {
        const { data } = await api.put(`/jobs/${editingJobId}`, formData);
        setJobs((previous) => previous.map((job) => (job._id === editingJobId ? data : job)));
      } else {
        const { data } = await api.post("/jobs", formData);
        setJobs((previous) => [data, ...previous]);
      }

      resetForm();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to save job.");
    }
  };

  const handleEdit = (job: Job) => {
    setEditingJobId(job._id);
    setFormData({
      company: job.company,
      position: job.position,
      status: job.status,
      location: job.location || "",
      jobType: job.jobType,
      appliedDate: job.appliedDate ? new Date(job.appliedDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
      notes: job.notes || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Delete this job application?");
    if (!confirmed) return;

    try {
      await api.delete(`/jobs/${id}`);
      setJobs((previous) => previous.filter((job) => job._id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to delete job.");
    }
  };

  const statusCounts = jobs.reduce<Record<string, number>>((accumulator, job) => {
    accumulator[job.status] = (accumulator[job.status] || 0) + 1;
    return accumulator;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Job Tracker</h1>
            <p className="text-sm text-slate-500">Signed in as {user?.name}</p>
          </div>
          <button onClick={logout} className="px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700">Logout</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <section className="grid md:grid-cols-4 gap-4">
          {statuses.map((status) => (
            <div key={status} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <p className="text-sm text-slate-500">{status}</p>
              <p className="text-3xl font-bold text-slate-900">{statusCounts[status] || 0}</p>
            </div>
          ))}
        </section>

        {error && <div className="p-4 rounded-lg bg-red-50 text-red-700">{error}</div>}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold">{editingJobId ? "Edit Job" : "Add New Job"}</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-sm font-medium">Company</span>
              <input value={formData.company} onChange={(event) => updateField("company", event.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Google" />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Position</span>
              <input value={formData.position} onChange={(event) => updateField("position", event.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Data Analyst" />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Status</span>
              <select value={formData.status} onChange={(event) => updateField("status", event.target.value)} className="w-full border rounded-lg px-3 py-2">
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Job Type</span>
              <select value={formData.jobType} onChange={(event) => updateField("jobType", event.target.value)} className="w-full border rounded-lg px-3 py-2">
                {jobTypes.map((jobType) => <option key={jobType}>{jobType}</option>)}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Location</span>
              <input value={formData.location} onChange={(event) => updateField("location", event.target.value)} className="w-full border rounded-lg px-3 py-2" placeholder="Atlanta, GA" />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Applied Date</span>
              <input type="date" value={formData.appliedDate} onChange={(event) => updateField("appliedDate", event.target.value)} className="w-full border rounded-lg px-3 py-2" />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-sm font-medium">Notes</span>
            <textarea value={formData.notes} onChange={(event) => updateField("notes", event.target.value)} className="w-full border rounded-lg px-3 py-2 min-h-24" placeholder="Recruiter name, next steps, interview notes..." />
          </label>

          <div className="flex gap-3">
            <button type="submit" className="px-5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700">{editingJobId ? "Update Job" : "Add Job"}</button>
            {editingJobId && <button type="button" onClick={resetForm} className="px-5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100">Cancel</button>}
          </div>
        </form>

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">Loading jobs...</div>
        ) : jobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center text-slate-600">No jobs yet. Add your first application above.</div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-4">Company</th>
                    <th className="p-4">Position</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Applied</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job._id} className="border-t border-slate-200">
                      <td className="p-4 font-medium">{job.company}</td>
                      <td className="p-4">{job.position}</td>
                      <td className="p-4">{job.status}</td>
                      <td className="p-4">{job.location || "-"}</td>
                      <td className="p-4">{job.jobType}</td>
                      <td className="p-4">{job.appliedDate ? new Date(job.appliedDate).toLocaleDateString() : "-"}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button onClick={() => handleEdit(job)} className="px-3 py-1 rounded-lg border border-slate-300 hover:bg-slate-100">Edit</button>
                          <button onClick={() => handleDelete(job._id)} className="px-3 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
