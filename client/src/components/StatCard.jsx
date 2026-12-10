function StatCard({ title, value, icon: Icon, color }) {

    const colors = {
        indigo: "bg-indigo-100 text-indigo-600",
        blue: "bg-blue-100 text-blue-600",
        amber: "bg-amber-100 text-amber-600",
        green: "bg-green-100 text-green-600",
        red: "bg-red-100 text-red-600",
        slate: "bg-slate-100 text-slate-600"
    };

    return (
        <div className="bg-white p-5 rounded-xl
            border border-slate-200 shadow-sm
            hover:shadow-md transition-shadow">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-slate-500 font-medium">
                        {title}
                    </p>

                    <h2 className="text-3xl font-bold
                        text-slate-800 mt-2">
                        {value}
                    </h2>

                </div>

                <div className={`p-3 rounded-xl
                    ${colors[color] || colors.indigo}`}>

                    <Icon size={25} />

                </div>

            </div>

        </div>
    );
}

export default StatCard;