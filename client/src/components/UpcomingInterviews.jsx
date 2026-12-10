import { CalendarDays, Clock } from "lucide-react";
import { Link } from "react-router-dom";

function UpcomingInterviews({ jobs }) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const interviews = jobs
        .filter((job) =>
            job.status === "Interviewing" &&
            job.interviewDate &&
            new Date(job.interviewDate) >= today
        )
        .sort((a, b) =>
            new Date(a.interviewDate) -
            new Date(b.interviewDate)
        )
        .slice(0, 4);

    return (
        <div className="bg-white rounded-xl border
            border-slate-200 p-6 shadow-sm">

            <div className="flex items-center justify-between mb-6">

                <h2 className="text-lg font-semibold">
                    Upcoming Interviews
                </h2>

                <Link
                    to="/interviews"
                    className="text-indigo-600 text-sm font-medium"
                >
                    View All
                </Link>

            </div>

            {interviews.length === 0 ? (

                <div className="text-center py-10 text-slate-500">

                    <CalendarDays
                        size={40}
                        className="mx-auto mb-3 text-slate-400"
                    />

                    <p>No upcoming interviews</p>

                    <p className="text-sm mt-2">
                        Your scheduled interviews will appear here.
                    </p>

                </div>

            ) : (

                <div className="space-y-4">

                    {interviews.map((job) => (

                        <div
                            key={job._id}
                            className="flex items-center gap-4
                            bg-slate-50 rounded-lg p-4"
                        >

                            <div className="bg-indigo-100
                                text-indigo-600 p-3 rounded-lg">

                                <CalendarDays size={23} />

                            </div>

                            <div className="flex-1">

                                <h3 className="font-semibold">
                                    {job.company}
                                </h3>

                                <p className="text-sm text-slate-500">
                                    {job.position}
                                </p>

                                <div className="flex items-center
                                    gap-2 text-xs text-indigo-600 mt-2">

                                    <Clock size={14} />

                                    {new Date(
                                        job.interviewDate
                                    ).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric"
                                    })}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default UpcomingInterviews;