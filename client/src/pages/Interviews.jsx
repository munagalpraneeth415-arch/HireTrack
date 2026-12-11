import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    CalendarDays,
    Clock,
    MapPin,
    BriefcaseBusiness,
    Pencil,
    Plus
} from "lucide-react";

import api from "../api/axios";

function Interviews() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState("Upcoming");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchInterviews = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/jobs", {
                    signal: controller.signal
                });

                if (!Array.isArray(response.data)) {
                    throw new Error("Invalid application data");
                }

                if (!controller.signal.aborted) {
                    setJobs(response.data);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.response?.data?.message ||
                        "Unable to load interviews."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchInterviews();

        return () => controller.abort();

    }, [refreshKey]);

    const today = new Date();

    const todayUTC = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const getDaysRemaining = (date) => {
        const interview = new Date(date);

        const interviewUTC = Date.UTC(
            interview.getUTCFullYear(),
            interview.getUTCMonth(),
            interview.getUTCDate()
        );

        return Math.round(
            (interviewUTC - todayUTC) / 86400000
        );
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    const interviews = jobs.filter(job =>
        job.interviewDate &&
        !Number.isNaN(new Date(job.interviewDate).getTime())
    );

    const upcomingInterviews = interviews
        .filter(job =>
            getDaysRemaining(job.interviewDate) >= 0 &&
            !["Rejected", "Offer"].includes(job.status)
        )
        .sort((a, b) =>
            new Date(a.interviewDate) -
            new Date(b.interviewDate)
        );

    const pastInterviews = interviews
        .filter(job =>
            getDaysRemaining(job.interviewDate) < 0
        )
        .sort((a, b) =>
            new Date(b.interviewDate) -
            new Date(a.interviewDate)
        );

    const todayInterviews = upcomingInterviews.filter(
        job => getDaysRemaining(job.interviewDate) === 0
    );

    const displayedInterviews =
        activeTab === "Upcoming"
            ? upcomingInterviews
            : pastInterviews;

    const getCountdown = (date) => {
        const days = getDaysRemaining(date);

        if (days === 0) return "Today";
        if (days === 1) return "Tomorrow";
        if (days > 1) return `In ${days} days`;

        return `${Math.abs(days)} day(s) ago`;
    };

    return (
        <div className="space-y-6">

            <div className="flex flex-col sm:flex-row
                sm:items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Interviews
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Stay prepared for your upcoming interviews.
                    </p>
                </div>

                <Link
                    to="/jobs/add"
                    className="flex items-center justify-center
                    gap-2 bg-indigo-600 hover:bg-indigo-700
                    text-white px-5 py-3 rounded-lg"
                >
                    <Plus size={20} />
                    Add Application
                </Link>

            </div>

            {error && (
                <div
                    role="alert"
                    className="bg-red-50 text-red-600
                    rounded-lg p-4"
                >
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

            {loading ? (

                <div className="flex flex-col items-center
                    justify-center py-20">

                    <div className="w-10 h-10 border-4
                        border-indigo-200 border-t-indigo-600
                        rounded-full animate-spin" />

                    <p className="text-slate-500 mt-4">
                        Loading interviews...
                    </p>

                </div>

            ) : !error && (

                <>

                    <div className="grid grid-cols-1
                        sm:grid-cols-3 gap-5">

                        <div className="bg-white border
                            border-slate-200 rounded-xl p-6">

                            <CalendarDays
                                className="text-indigo-600 mb-3"
                                size={28}
                            />

                            <p className="text-slate-500">
                                Upcoming Interviews
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                {upcomingInterviews.length}
                            </h2>

                        </div>

                        <div className="bg-white border
                            border-slate-200 rounded-xl p-6">

                            <Clock
                                className="text-amber-600 mb-3"
                                size={28}
                            />

                            <p className="text-slate-500">
                                Interviews Today
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                {todayInterviews.length}
                            </h2>

                        </div>

                        <div className="bg-white border
                            border-slate-200 rounded-xl p-6">

                            <BriefcaseBusiness
                                className="text-green-600 mb-3"
                                size={28}
                            />

                            <p className="text-slate-500">
                                Past Interviews
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                {pastInterviews.length}
                            </h2>

                        </div>

                    </div>

                    <div className="flex gap-3 border-b
                        border-slate-200">

                        {["Upcoming", "Past"].map(tab => (

                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-5 py-3 font-medium
                                    border-b-2 ${
                                    activeTab === tab
                                        ? "border-indigo-600 text-indigo-600"
                                        : "border-transparent text-slate-500"
                                }`}
                            >
                                {tab} Interviews
                            </button>

                        ))}

                    </div>

                    {displayedInterviews.length === 0 ? (

                        <div className="bg-white border
                            border-slate-200 rounded-xl
                            text-center py-16 px-5">

                            <CalendarDays
                                size={50}
                                className="mx-auto text-slate-400 mb-4"
                            />

                            <h2 className="text-xl font-semibold">
                                No {activeTab.toLowerCase()} interviews
                            </h2>

                            <p className="text-slate-500 mt-2">
                                Add interview dates to your applications
                                to track them here.
                            </p>

                            <Link
                                to="/jobs"
                                className="inline-block mt-5
                                bg-indigo-600 text-white
                                px-5 py-3 rounded-lg"
                            >
                                View Applications
                            </Link>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1
                            lg:grid-cols-2 gap-6">

                            {displayedInterviews.map(job => (

                                <div
                                    key={job._id}
                                    className="bg-white border
                                    border-slate-200 rounded-xl
                                    p-6 shadow-sm"
                                >

                                    <div className="flex items-start
                                        justify-between gap-3">

                                        <div className="flex gap-3">

                                            <div className="w-12 h-12
                                                shrink-0 bg-indigo-100
                                                text-indigo-600 rounded-xl
                                                flex items-center
                                                justify-center
                                                text-xl font-bold">

                                                {job.company?.charAt(0)
                                                    .toUpperCase() || "?"}

                                            </div>

                                            <div>
                                                <h2 className="font-bold
                                                    text-lg text-slate-800">
                                                    {job.position}
                                                </h2>

                                                <p className="text-slate-500">
                                                    {job.company}
                                                </p>
                                            </div>

                                        </div>

                                        <span className="bg-indigo-50
                                            text-indigo-600 px-3 py-1
                                            rounded-full text-xs font-medium">

                                            {getCountdown(job.interviewDate)}

                                        </span>

                                    </div>

                                    <div className="space-y-3 mt-5
                                        text-sm text-slate-600">

                                        <div className="flex items-center gap-2">
                                            <CalendarDays size={18} />
                                            {formatDate(job.interviewDate)}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <MapPin size={18} />
                                            {job.location || "Not specified"}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <BriefcaseBusiness size={18} />
                                            {job.jobType}
                                        </div>

                                        <p>
                                            Status: {job.status}
                                        </p>

                                    </div>

                                    {job.notes && (

                                        <div className="bg-slate-50
                                            rounded-lg p-3 mt-4">

                                            <p className="text-sm
                                                text-slate-600
                                                whitespace-pre-wrap
                                                break-words">
                                                {job.notes}
                                            </p>

                                        </div>

                                    )}

                                    <Link
                                        to={`/jobs/edit/${job._id}`}
                                        className="inline-flex items-center
                                        gap-2 mt-5 bg-indigo-50
                                        text-indigo-600 px-4 py-2
                                        rounded-lg hover:bg-indigo-100"
                                    >
                                        <Pencil size={16} />
                                        Edit Interview
                                    </Link>

                                </div>

                            ))}

                        </div>

                    )}

                </>

            )}

        </div>
    );
}

export default Interviews;