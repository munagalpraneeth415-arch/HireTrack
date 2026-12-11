import { Link } from "react-router-dom";

import {
    MapPin,
    BriefcaseBusiness,
    CalendarDays,
    Pencil,
    Trash2,
    ExternalLink
} from "lucide-react";

function JobCard({ job, onDelete }) {

    const statusColors = {
        Saved: "bg-slate-100 text-slate-700",
        Applied: "bg-blue-100 text-blue-700",
        Interviewing: "bg-amber-100 text-amber-700",
        Offer: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700"
    };

    const formatDate = (date) => {
        if (!date) return "Not specified";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    const safeJobLink = (link) => {
        try {
            const url = new URL(link);

            return ["http:", "https:"].includes(url.protocol)
                ? url.href
                : null;
        } catch {
            return null;
        }
    };

    const jobLink = safeJobLink(job.jobLink);

    return (
        <div className="bg-white border border-slate-200
            rounded-xl p-6 shadow-sm hover:shadow-md
            transition-shadow">

            <div className="flex items-start gap-4">

                <div className="w-12 h-12 shrink-0
                    bg-indigo-100 text-indigo-600
                    rounded-xl flex items-center
                    justify-center text-xl font-bold">

                    {job.company?.charAt(0).toUpperCase() || "?"}

                </div>

                <div className="flex-1 min-w-0">

                    <h2 className="text-lg font-bold
                        text-slate-800 break-words">
                        {job.position}
                    </h2>

                    <p className="text-slate-500 break-words">
                        {job.company}
                    </p>

                </div>

                <span className={`px-3 py-1 rounded-full
                    text-xs font-medium ${
                        statusColors[job.status] ||
                        statusColors.Saved
                    }`}>

                    {job.status}

                </span>

            </div>

            <div className="space-y-3 mt-6 text-sm
                text-slate-600">

                <div className="flex items-center gap-2">
                    <MapPin size={17} />

                    {job.location || "Location not specified"}
                </div>

                <div className="flex items-center gap-2">
                    <BriefcaseBusiness size={17} />

                    {job.jobType}
                </div>

                <div className="flex items-center gap-2">
                    <CalendarDays size={17} />

                    Applied: {formatDate(job.appliedDate)}
                </div>

                {job.interviewDate && (
                    <div className="flex items-center gap-2
                        text-indigo-600">

                        <CalendarDays size={17} />

                        Interview: {formatDate(job.interviewDate)}

                    </div>
                )}

            </div>

            {job.notes && (
                <div className="mt-4 bg-slate-50
                    rounded-lg p-3">

                    <p className="text-sm text-slate-600
                        whitespace-pre-wrap break-words">
                        {job.notes}
                    </p>

                </div>
            )}

            <div className="flex flex-wrap items-center
                justify-between gap-3 border-t
                border-slate-100 pt-4 mt-5">

                <div className="flex gap-2">

                    <Link
                        to={`/jobs/edit/${job._id}`}
                        className="flex items-center gap-2
                        px-3 py-2 rounded-lg bg-indigo-50
                        text-indigo-600 hover:bg-indigo-100"
                    >
                        <Pencil size={16} />
                        Edit
                    </Link>

                    <button
                        type="button"
                        onClick={() => onDelete(job)}
                        className="flex items-center gap-2
                        px-3 py-2 rounded-lg bg-red-50
                        text-red-600 hover:bg-red-100"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>

                </div>

                {jobLink && (
                    <a
                        href={jobLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2
                        text-sm text-indigo-600"
                    >
                        Job Link
                        <ExternalLink size={15} />
                    </a>
                )}

            </div>

        </div>
    );
}

export default JobCard;