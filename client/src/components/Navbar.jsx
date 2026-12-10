import { Menu, UserRound } from "lucide-react";
import useAuth from "../context/useAuth";

function Navbar({ onMenuClick }) {

    const { user } = useAuth();

    const today = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <header className="bg-white border-b border-slate-200
            px-4 md:px-8 py-4 flex items-center justify-between">

            <div className="flex items-center gap-4">

                <button
                    onClick={onMenuClick}
                    className="lg:hidden text-slate-700"
                    aria-label="Open sidebar"
                >
                    <Menu size={25} />
                </button>

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                        Career Workspace
                    </h2>

                    <p className="text-xs text-slate-500">
                        {today}
                    </p>
                </div>

            </div>

            <div className="flex items-center gap-3">

                <div className="hidden sm:block text-right">

                    <p className="text-sm font-semibold text-slate-800">
                        {user?.name}
                    </p>

                    <p className="text-xs text-slate-500">
                        Job Seeker
                    </p>

                </div>

                <div className="w-10 h-10 bg-indigo-100
                    rounded-full flex items-center justify-center">

                    <UserRound
                        size={21}
                        className="text-indigo-600"
                    />

                </div>

            </div>

        </header>
    );
}

export default Navbar;