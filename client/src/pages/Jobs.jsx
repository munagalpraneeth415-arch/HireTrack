import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Search,
    Plus,
    BriefcaseBusiness,
    RefreshCw
} from "lucide-react";

import api from "../api/axios";
import JobCard from "../components/JobCard";

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [jobType, setJobType] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        const fetchJobs = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/jobs", {
                    params: {
                        search,
                        status,
                        jobType
                    },
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    if (!Array.isArray(response.data)) {
                        throw new Error("Invalid application data");
                    }

                    setJobs(response.data);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.response?.data?.message ||
                        "Unable to load applications."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        const timer = setTimeout(fetchJobs, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [search, status, jobType, refreshKey]);

    const handleDelete = async (job) => {
        if (deleting) return;

        const confirmed = window.confirm(
            `Delete the ${job.position} application at ${job.company}?`
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");
            setSuccess("");

            await api.delete(`/jobs/${job._id}`);

            setJobs(previous =>
                previous.filter(item => item._id !== job._id)
            );

            setSuccess("Application deleted successfully.");
            setRefreshKey(previous => previous + 1);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete application."
            );
        } finally {
            setDeleting(false);
        }
    };

    const clearFilters = () => {
        setSearch("");
        setStatus("All");
        setJobType("All");
    };

    return (
        <div className="space-y-6">

            <div className="flex flex-col sm:flex-row
                sm:items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        My Applications
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Manage and track all your job opportunities.
                    </p>
                </div>

                <Link
                    to="/jobs/add"
                    className="flex items-center justify-center
                    gap-2 bg-indigo-600 hover:bg-indigo-700
                    text-white px-5 py-3 rounded-lg font-medium"
                >
                    <Plus size={20} />
                    Add Application
                </Link>

            </div>

            {success && (
                <div role="status"
                    className="bg-green-50 border border-green-200
                    text-green-700 rounded-lg p-4">
                    {success}
                </div>
            )}

            {error && (
                <div role="alert"
                    className="bg-red-50 border border-red-200
                    text-red-700 rounded-lg p-4">

                    <p>{error}</p>

                    <button
                        onClick={() => setRefreshKey(
                            previous => previous + 1
                        )}
                        className="underline mt-2"
                    >
                        Try Again
                    </button>

                </div>
            )}

            <div className="bg-white border border-slate-200
                rounded-xl p-5 shadow-sm">

                <div className="grid grid-cols-1
                    md:grid-cols-2 xl:grid-cols-4 gap-4">

                    <div className="relative">

                        <Search
                            size={19}
                            className="absolute left-3 top-3.5
                            text-slate-400"
                        />

                        <input
                            type="search"
                            aria-label="Search applications"
                            placeholder="Search company or position"
                            value={search}
                            onChange={event =>
                                setSearch(event.target.value)
                            }
                            className="w-full border border-slate-300
                            rounded-lg pl-10 pr-3 py-3 outline-none
                            focus:ring-2 focus:ring-indigo-500"
                        />

                    </div>

                    <select
                        aria-label="Filter by status"
                        value={status}
                        onChange={event =>
                            setStatus(event.target.value)
                        }
                        className="border border-slate-300
                        rounded-lg px-4 py-3 bg-white"
                    >
                        <option value="All">All Statuses</option>
                        <option>Saved</option>
                        <option>Applied</option>
                        <option>Interviewing</option>
                        <option>Offer</option>
                        <option>Rejected</option>
                    </select>

                    <select
                        aria-label="Filter by job type"
                        value={jobType}
                        onChange={event =>
                            setJobType(event.target.value)
                        }
                        className="border border-slate-300
                        rounded-lg px-4 py-3 bg-white"
                    >
                        <option value="All">All Job Types</option>
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Internship</option>
                        <option>Contract</option>
                    </select>

                    <button
                        onClick={clearFilters}
                        className="flex items-center justify-center
                        gap-2 border border-slate-300 rounded-lg
                        px-4 py-3 text-slate-600 hover:bg-slate-50"
                    >
                        <RefreshCw size={17} />
                        Clear Filters
                    </button>

                </div>

            </div>

            {loading ? (

                <div className="flex flex-col items-center
                    justify-center py-20">

                    <div className="w-10 h-10 border-4
                        border-indigo-200 border-t-indigo-600
                        rounded-full animate-spin" />

                    <p className="text-slate-500 mt-4">
                        Loading applications...
                    </p>

                </div>

            ) : error ? null : jobs.length === 0 ? (

                <div className="bg-white rounded-xl border
                    border-slate-200 text-center py-16 px-5">

                    <BriefcaseBusiness
                        size={50}
                        className="mx-auto text-slate-400 mb-4"
                    />

                    <h2 className="text-xl font-semibold
                        text-slate-800">
                        No applications found
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Add a new application or change your filters.
                    </p>

                    <Link
                        to="/jobs/add"
                        className="inline-block mt-5 bg-indigo-600
                        text-white px-5 py-3 rounded-lg"
                    >
                        Add Application
                    </Link>

                </div>

            ) : (

                <div>

                    <p className="text-slate-500 mb-4">
                        Showing {jobs.length} application(s)
                    </p>

                    <div className="grid grid-cols-1
                        lg:grid-cols-2 2xl:grid-cols-3 gap-6">

                        {jobs.map(job => (
                            <JobCard
                                key={job._id}
                                job={job}
                                onDelete={handleDelete}
                            />
                        ))}

                    </div>

                </div>

            )}

        </div>
    );
}

export default Jobs;