import { NavLink } from "react-router-dom";

import {
    BriefcaseBusiness,
    LayoutDashboard,
    Briefcase,
    PlusCircle,
    CalendarDays,
    LogOut,
    X
} from "lucide-react";

import useAuth from "../context/useAuth";

function Sidebar({ isOpen, onClose }) {

    const { logout } = useAuth();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Applications",
            path: "/jobs",
            icon: Briefcase
        },
        {
            name: "Add Job",
            path: "/jobs/add",
            icon: PlusCircle
        },
        {
            name: "Interviews",
            path: "/interviews",
            icon: CalendarDays
        }
    ];

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed top-0 left-0 h-screen w-64
                bg-slate-900 text-white z-50 flex flex-col
                transition-transform duration-300
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0`}
            >

                <div className="flex items-center justify-between
                    px-6 py-7">

                    <div className="flex items-center gap-3">

                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <BriefcaseBusiness size={24} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">
                                HireTrack
                            </h1>

                            <p className="text-xs text-slate-400">
                                Career Management
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        className="lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={22} />
                    </button>

                </div>

                <div className="px-4 mt-5">

                    <p className="text-xs text-slate-500
                        font-semibold px-3 mb-4">
                        WORKSPACE
                    </p>

                    <nav className="space-y-2">

                        {menuItems.map((item) => {

                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3
                                        px-4 py-3 rounded-lg
                                        transition-colors
                                        ${isActive
                                            ? "bg-indigo-600 text-white"
                                            : "text-slate-300 hover:bg-slate-800"
                                        }`
                                    }
                                >
                                    <Icon size={20} />

                                    <span className="text-sm font-medium">
                                        {item.name}
                                    </span>

                                </NavLink>
                            );
                        })}

                    </nav>

                </div>

                <div className="mt-auto p-4 border-t border-slate-800">

                    <button
                        onClick={logout}
                        className="flex items-center gap-3
                        w-full px-4 py-3 rounded-lg
                        text-slate-300 hover:bg-red-600
                        hover:text-white transition-colors"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>

                </div>

            </aside>
        </>
    );
}

export default Sidebar;