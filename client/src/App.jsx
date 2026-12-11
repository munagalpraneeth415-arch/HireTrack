import { lazy, Suspense } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import AuthProvider from "./context/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import Loader from "./components/Loader";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Jobs = lazy(() => import("./pages/Jobs"));
const AddJob = lazy(() => import("./pages/AddJob"));
const EditJob = lazy(() => import("./pages/EditJob"));
const Interviews = lazy(() => import("./pages/Interviews"));

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Suspense fallback={<Loader />}>
                    <Routes>
                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" replace />}
                        />

                        <Route path="/login" element={<Login />} />

                        <Route path="/register" element={<Register />} />

                        <Route
                            element={
                                <ProtectedRoute>
                                    <DashboardLayout />
                                </ProtectedRoute>
                            }
                        >
                            <Route
                                path="/dashboard"
                                element={<Dashboard />}
                            />

                            <Route
                                path="/jobs"
                                element={<Jobs />}
                            />

                            <Route
                                path="/jobs/add"
                                element={<AddJob />}
                            />

                            <Route
                                path="/jobs/edit/:id"
                                element={<EditJob />}
                            />

                            <Route
                                path="/interviews"
                                element={<Interviews />}
                            />
                        </Route>

                        <Route
                            path="*"
                            element={<Navigate to="/dashboard" replace />}
                        />
                    </Routes>
                </Suspense>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;