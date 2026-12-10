import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Mail, Lock, Eye, EyeOff } from "lucide-react";
import useAuth from "../context/useAuth";
import Loader from "../components/Loader";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { login, user, loading } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login(email, password);
            navigate("/dashboard", { replace: true });
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to login. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <Loader />;

    if (user) return <Navigate to="/dashboard" replace />;

    return (
        <div className="min-h-screen flex items-center justify-center bg-indigo-50 px-4 py-8">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <div className="text-center mb-8">

                    <div className="bg-indigo-600 text-white w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <BriefcaseBusiness size={28} />
                    </div>

                    <h1 className="text-3xl font-bold text-indigo-600">
                        HireTrack
                    </h1>

                    <h2 className="text-2xl font-semibold mt-4">
                        Welcome back
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Manage your career journey in one place.
                    </p>

                </div>

                {error && (
                    <div role="alert" className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label htmlFor="email" className="block font-medium mb-2">
                            Email address
                        </label>

                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-slate-400" size={20} />

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                                className="w-full border border-slate-300 rounded-lg pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="password" className="block font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <Lock className="absolute left-3 top-3 text-slate-400" size={20} />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                                className="w-full border border-slate-300 rounded-lg pl-11 pr-11 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-slate-400"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>

                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
                    >
                        {submitting ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <p className="text-center text-slate-500 mt-6">
                    Don't have an account?{" "}

                    <Link to="/register" className="text-indigo-600 font-semibold">
                        Register
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;