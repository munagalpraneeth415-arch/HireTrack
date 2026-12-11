import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import api from "../api/axios";
import JobForm from "../components/JobForm";

function EditJob() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchJob = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(`/jobs/${id}`, {
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setJob(response.data);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.response?.data?.message ||
                        "Unable to load application."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchJob();

        return () => controller.abort();

    }, [id, refreshKey]);

    const handleUpdateJob = async (jobData) => {
        try {
            setSubmitting(true);

            await api.put(`/jobs/${id}`, jobData);

            navigate("/jobs");

        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center
                justify-center min-h-[60vh]">

                <div className="w-10 h-10 border-4
                    border-indigo-200 border-t-indigo-600
                    rounded-full animate-spin" />

                <p className="text-slate-500 mt-4">
                    Loading application...
                </p>

            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="bg-white border border-red-200
                rounded-xl p-8 text-center">

                <p className="text-red-600 mb-5">
                    {error || "Application not found"}
                </p>

                <div className="flex justify-center gap-3">

                    <button
                        onClick={() => setRefreshKey(
                            previous => previous + 1
                        )}
                        className="bg-indigo-600 text-white
                        px-5 py-2 rounded-lg"
                    >
                        Try Again
                    </button>

                    <Link
                        to="/jobs"
                        className="border border-slate-300
                        px-5 py-2 rounded-lg"
                    >
                        Back to Applications
                    </Link>

                </div>

            </div>
        );
    }

    return (
        <div className="space-y-6">

            <Link
                to="/jobs"
                className="inline-flex items-center gap-2
                text-slate-600 hover:text-indigo-600"
            >
                <ArrowLeft size={18} />
                Back to Applications
            </Link>

            <div>

                <h1 className="text-3xl font-bold text-slate-800">
                    Edit Application
                </h1>

                <p className="text-slate-500 mt-2">
                    Update your application details and progress.
                </p>

            </div>

            <JobForm
                key={job._id}
                initialData={job}
                onSubmit={handleUpdateJob}
                submitting={submitting}
                buttonText="Update Application"
            />

        </div>
    );
}

export default EditJob;