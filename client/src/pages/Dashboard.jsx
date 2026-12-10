import useAuth from "../context/useAuth";

function Dashboard() {

    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">

                <h1 className="text-3xl font-bold text-indigo-600">
                    Welcome, {user?.name}!
                </h1>

                <p className="text-slate-500 mt-3">
                    You have successfully logged into HireTrack.
                </p>

                <p className="mt-2">
                    {user?.email}
                </p>

                <button
                    onClick={logout}
                    className="mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg"
                >
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Dashboard;