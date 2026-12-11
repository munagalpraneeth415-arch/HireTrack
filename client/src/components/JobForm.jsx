import { useState } from "react";
import { Link } from "react-router-dom";

function JobForm({
    initialData = {},
    onSubmit,
    submitting = false,
    buttonText = "Save Application"
}) {
    const [formData, setFormData] = useState({
        company: initialData.company || "",
        position: initialData.position || "",
        location: initialData.location || "",
        jobType: initialData.jobType || "Full-time",
        status: initialData.status || "Saved",
        appliedDate: initialData.appliedDate?.slice(0, 10) || "",
        interviewDate: initialData.interviewDate?.slice(0, 10) || "",
        jobLink: initialData.jobLink || "",
        notes: initialData.notes || ""
    });

    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!formData.company.trim() ||
            !formData.position.trim()) {
            setError("Company and position are required.");
            return;
        }

        if (
            formData.appliedDate &&
            formData.interviewDate &&
            formData.interviewDate < formData.appliedDate
        ) {
            setError(
                "Interview date cannot be before the applied date."
            );
            return;
        }

        if (formData.jobLink.trim()) {
            try {
                const url = new URL(formData.jobLink.trim());

                if (!["http:", "https:"].includes(url.protocol)) {
                    throw new Error("Invalid URL");
                }
            } catch {
                setError("Enter a valid HTTP or HTTPS job link.");
                return;
            }
        }

        const jobData = {
            ...formData,
            company: formData.company.trim(),
            position: formData.position.trim(),
            location: formData.location.trim(),
            jobLink: formData.jobLink.trim(),
            notes: formData.notes.trim(),
            appliedDate: formData.appliedDate || null,
            interviewDate: formData.interviewDate || null
        };

        try {
            await onSubmit(jobData);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to save application. Please try again."
            );
        }
    };

    const inputStyle =
        "w-full border border-slate-300 rounded-lg px-4 py-3 " +
        "outline-none focus:ring-2 focus:ring-indigo-500 " +
        "focus:border-indigo-500 bg-white";

    const labelStyle =
        "block text-sm font-medium text-slate-700 mb-2";

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border
            border-slate-200 shadow-sm p-6 md:p-8"
        >
            {error && (
                <div
                    role="alert"
                    className="bg-red-50 text-red-600
                    rounded-lg p-3 mb-6"
                >
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1
                md:grid-cols-2 gap-6">

                <div>
                    <label htmlFor="company" className={labelStyle}>
                        Company Name *
                    </label>

                    <input
                        id="company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Frigga Cloud"
                        className={inputStyle}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="position" className={labelStyle}>
                        Job Position *
                    </label>

                    <input
                        id="position"
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        placeholder="e.g. Software Developer"
                        className={inputStyle}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="location" className={labelStyle}>
                        Location
                    </label>

                    <input
                        id="location"
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Hyderabad"
                        className={inputStyle}
                    />
                </div>

                <div>
                    <label htmlFor="jobType" className={labelStyle}>
                        Job Type
                    </label>

                    <select
                        id="jobType"
                        name="jobType"
                        value={formData.jobType}
                        onChange={handleChange}
                        className={inputStyle}
                    >
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Internship</option>
                        <option>Contract</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="status" className={labelStyle}>
                        Application Status
                    </label>

                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={inputStyle}
                    >
                        <option>Saved</option>
                        <option>Applied</option>
                        <option>Interviewing</option>
                        <option>Offer</option>
                        <option>Rejected</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="appliedDate" className={labelStyle}>
                        Applied Date
                    </label>

                    <input
                        id="appliedDate"
                        type="date"
                        name="appliedDate"
                        value={formData.appliedDate}
                        onChange={handleChange}
                        className={inputStyle}
                    />
                </div>

                <div>
                    <label htmlFor="interviewDate" className={labelStyle}>
                        Interview Date
                    </label>

                    <input
                        id="interviewDate"
                        type="date"
                        name="interviewDate"
                        value={formData.interviewDate}
                        onChange={handleChange}
                        className={inputStyle}
                    />
                </div>

                <div>
                    <label htmlFor="jobLink" className={labelStyle}>
                        Job Link
                    </label>

                    <input
                        id="jobLink"
                        type="url"
                        name="jobLink"
                        value={formData.jobLink}
                        onChange={handleChange}
                        placeholder="https://example.com/careers"
                        className={inputStyle}
                    />
                </div>

                <div className="md:col-span-2">
                    <label htmlFor="notes" className={labelStyle}>
                        Notes
                    </label>

                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Interview details, recruiter information..."
                        rows={5}
                        className={inputStyle}
                    />
                </div>

            </div>

            <div className="flex flex-wrap justify-end
                gap-3 mt-8">

                <Link
                    to="/jobs"
                    className="border border-slate-300
                    text-slate-700 px-6 py-3 rounded-lg
                    hover:bg-slate-50"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-indigo-600 hover:bg-indigo-700
                    text-white px-6 py-3 rounded-lg
                    font-medium disabled:opacity-50"
                >
                    {submitting ? "Saving..." : buttonText}
                </button>

            </div>
        </form>
    );
}

export default JobForm;