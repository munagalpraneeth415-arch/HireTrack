import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function DashboardCharts({ stats }) {
    const data = [
        { name: "Saved", value: stats.saved, color: "#94a3b8" },
        { name: "Applied", value: stats.applied, color: "#6366f1" },
        { name: "Interviewing", value: stats.interviewing, color: "#f59e0b" },
        { name: "Offer", value: stats.offer, color: "#22c55e" },
        { name: "Rejected", value: stats.rejected, color: "#ef4444" }
    ];

    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm min-w-0">

                <h2 className="text-lg font-semibold mb-4">
                    Application Distribution
                </h2>

                {stats.total === 0 ? (
                    <div className="h-72 flex items-center justify-center text-slate-500">
                        No applications to display
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height={288}>
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="45%"
                                innerRadius={55}
                                outerRadius={85}
                                paddingAngle={3}
                            >
                                {data.map((item) => (
                                    <Cell
                                        key={item.name}
                                        fill={item.color}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                )}

            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm min-w-0">

                <h2 className="text-lg font-semibold mb-4">
                    Application Overview
                </h2>

                <ResponsiveContainer width="100%" height={288}>
                    <BarChart data={data}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="name"
                            tick={{ fontSize: 11 }}
                        />

                        <YAxis
                            allowDecimals={false}
                            domain={[0, "auto"]}
                        />

                        <Tooltip />

                        <Bar
                            dataKey="value"
                            name="Applications"
                            radius={[6, 6, 0, 0]}
                        >
                            {data.map((item) => (
                                <Cell
                                    key={item.name}
                                    fill={item.color}
                                />
                            ))}
                        </Bar>

                    </BarChart>
                </ResponsiveContainer>

            </div>

        </div>
    );
}

export default DashboardCharts;