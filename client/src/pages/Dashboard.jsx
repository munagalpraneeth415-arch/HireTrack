import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    BriefcaseBusiness,
    Bookmark,
    Send,
    CalendarDays,
    Award,
    CircleX,
    Plus,
    RefreshCw
} from "lucide-react";

import useAuth from "../context/useAuth";
import api from "../api/axios";

import StatCard from "../components/StatCard";
import DashboardCharts from "../components/DashboardCharts";
import RecentApplications from "../components/RecentApplications";
import UpcomingInterviews from "../components/UpcomingInterviews";

function Dashboard() {
    const { user } = useAuth();

    const [stats, setStats] = useState({
        total: 0,
        saved: 0,
        applied: 0,
        interviewing: 0,
        offer: 0,
        rejected: 0
    });

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const [statsResponse, jobsResponse] =
                    await Promise.all([
                        api.get("/jobs/stats", {
                            signal: controller.signal
                        }),
                        api.get("/jobs", {
                            signal: controller.signal
                        })
                    ]);

                if (!controller.signal.aborted) {
                    if (!Array.isArray(jobsResponse.data)) {
                        throw new Error("Invalid job data received");
                    }

                    setStats(statsResponse.data);
                    setJobs(jobsResponse.data);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(
                        error.response?.data?.message ||
                        error.message ||
                        "Unable to load dashboard data"
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchDashboard();

        return () => controller.abort();

    }, [refreshKey]);

    const cards = [
        {
            title: "Total Applications",
            value: stats.total,
            icon: BriefcaseBusiness,
            color: "indigo"
        },
        {
            title: "Saved",
            value: stats.saved,
            icon: Bookmark,
            color: "slate"
        },
        {
            title: "Applied",
            value: stats.applied,
            icon: Send,
            color: "blue"
        },
        {
            title: "Interviewing",
            value: stats.interviewing,
            icon: CalendarDays,
            color: "amber"
        },
        {
            title: "Offers",
            value: stats.offer,
            icon: Award,
            color: "green"
        },
        {
            title: "Rejected",
            value: stats.rejected,
            icon: CircleX,
            color: "red"
        }
    ];

    const refreshDashboard = () => {
        setRefreshKey(previous => previous + 1);
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">

                <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />

                <p className="text-slate-500 mt-4">
                    Loading dashboard...
                </p>

            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white rounded-xl border border-red-200 p-8 text-center">

                <p className="text-red-600 mb-4">
                    {error}
                </p>

                <button
                    onClick={refreshDashboard}
                    className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
                >
                    Try Again
                </button>

            </div>
        );
    }

    return (
        <div className="space-y-8">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
                        Welcome back, {user?.name}!
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Here is an overview of your career journey.
                    </p>
                </div>

                <div className="flex gap-3">

                    <button
                        onClick={refreshDashboard}
                        className="bg-white border border-slate-200 rounded-lg p-3 text-slate-600 hover:bg-slate-100"
                        aria-label="Refresh dashboard"
                    >
                        <RefreshCw size={20} />
                    </button>

                    <Link
                        to="/jobs/add"
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-medium"
                    >
                        <Plus size={20} />
                        Add Application
                    </Link>

                </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-5">

                {cards.map((card) => (
                    <StatCard
                        key={card.title}
                        title={card.title}
                        value={card.value}
                        icon={card.icon}
                        color={card.color}
                    />
                ))}

            </div>

            <DashboardCharts stats={stats} />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                <RecentApplications jobs={jobs} />

                <UpcomingInterviews jobs={jobs} />

            </div>

        </div>
    );
}

export default Dashboard;