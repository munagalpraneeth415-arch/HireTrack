import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import api from "../api/axios";
import JobForm from "../components/JobForm";

function AddJob() {
    const navigate = useNavigate();

    const [submitting, setSubmitting] = useState(false);

    const handleAddJob = async (jobData) => {
        try {
            setSubmitting(true);

            await api.post("/jobs", jobData);

            navigate("/jobs");

        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">

            <Link
                to="/dashboard"
                className="inline-flex items-center gap-2
                text-slate-600 hover:text-indigo-600"
            >
                <ArrowLeft size={18} />
                Back to Dashboard
            </Link>

            <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Add Application
                </h1>

                <p className="text-slate-500 mt-2">
                    Track a new job opportunity in your career journey.
                </p>
            </div>

            <JobForm
                onSubmit={handleAddJob}
                submitting={submitting}
                buttonText="Add Application"
            />

        </div>
    );
}

export default AddJob;