import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";
import useAuth from "../context/useAuth";
import Loader from "../components/Loader";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { register, user, loading } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setSubmitting(true);

        try {
            await register(
                formData.name,
                formData.email,
                formData.password
            );

            navigate("/dashboard", { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <Loader />;

    if (user) return <Navigate to="/dashboard" replace />;

    const inputStyle = "w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500";

    return (
        <div className="min-h-screen flex items-center justify-center bg-indigo-50 px-4 py-8">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <div className="text-center mb-6">

                    <div className="bg-indigo-600 text-white w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <BriefcaseBusiness size={28} />
                    </div>

                    <h1 className="text-3xl font-bold text-indigo-600">
                        HireTrack
                    </h1>

                    <h2 className="text-2xl font-semibold mt-4">
                        Create your account
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Start tracking your career journey.
                    </p>

                </div>

                {error && (
                    <div role="alert" className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label htmlFor="name" className="block font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block font-medium mb-2">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                            className={inputStyle}
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block font-medium mb-2">
                            Confirm Password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                            className={inputStyle}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
                    >
                        {submitting ? "Creating account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center text-slate-500 mt-6">
                    Already have an account?{" "}

                    <Link to="/login" className="text-indigo-600 font-semibold">
                        Sign In
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Register;