function Loader() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">

                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin">
                </div>

                <p className="text-slate-500">
                    Loading HireTrack...
                </p>

            </div>
        </div>
    );
}

export default Loader;