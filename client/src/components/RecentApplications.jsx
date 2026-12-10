import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function RecentApplications({ jobs = [] }) {
    const applications = Array.isArray(jobs) ? jobs : [];

    const statusColors = {
        Saved: "bg-slate-100 text-slate-600",
        Applied: "bg-blue-100 text-blue-700",
        Interviewing: "bg-amber-100 text-amber-700",
        Offer: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700"
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">
                    Recent Applications
                </h2>

                <Link
                    to="/jobs"
                    className="text-indigo-600 text-sm font-medium"
                >
                    View All
                </Link>
            </div>

            {applications.length === 0 ? (
                <div className="text-center py-10 text-slate-500">

                    <BriefcaseBusiness
                        size={40}
                        className="mx-auto mb-3 text-slate-400"
                    />

                    <p>No job applications yet</p>

                    <Link
                        to="/jobs/add"
                        className="text-indigo-600 text-sm inline-block mt-3"
                    >
                        Add your first application
                    </Link>

                </div>
            ) : (
                <div className="space-y-4">

                    {applications.slice(0, 5).map((job) => (
                        <div
                            key={job._id}
                            className="flex items-center gap-3 border-b border-slate-100 pb-4"
                        >
                            <div className="w-11 h-11 shrink-0 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold">
                                {job.company?.charAt(0).toUpperCase() || "?"}
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-slate-800 truncate">
                                    {job.company}
                                </h3>

                                <p className="text-sm text-slate-500 truncate">
                                    {job.position}
                                </p>
                            </div>

                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                statusColors[job.status] ||
                                statusColors.Saved
                            }`}>
                                {job.status}
                            </span>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default RecentApplications;