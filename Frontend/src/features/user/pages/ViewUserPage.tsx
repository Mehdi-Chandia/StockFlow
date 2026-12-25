
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { IUser } from "../types/user";
import axios from "axios";
import { getUser } from "../services/createUserService";
import { ArrowLeft, UserRound } from "lucide-react";

const ViewUserPage = () => {
    const { userId } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState<IUser | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch user
    useEffect(() => {
        const fetchUser = async () => {
            if (!userId) {
                setLoading(false);
                return;
            }

            try {
                const response = await getUser(userId);
                console.log("user", response.data);

                setUser(response.data);
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log("error while fetching user", error.response?.data);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [userId]);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "ACTIVE":
                return "bg-emerald-500/10 text-emerald-400";
            case "INACTIVE":
                return "bg-amber-500/10 text-amber-400";
            case "BLOCKED":
                return "bg-red-500/10 text-red-400";
            default:
                return "bg-slate-500/10 text-slate-400";
        }
    };

    if (loading) {
        return (
            <div className="text-center py-16 text-slate-400">
                Loading user details...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="text-center py-16">
                <p className="text-slate-300">User not found.</p>
                <button
                    onClick={() => navigate("/users")}
                    className="text-cyan-400 mt-3 text-sm"
                >
                    Back to Users
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-white">
                        User Details
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        View complete user information and account details.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/users")}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2A3036] text-slate-300 hover:bg-[#25313D] text-sm"
                >
                    <ArrowLeft size={16} />
                    Back
                </button>
            </div>

            {/* User Profile */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-6">

                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center">
                        <UserRound size={28} className="text-cyan-400" />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-white">
                            {user.firstName} {user.lastName}
                        </h2>
                        <p className="text-sm text-slate-400">
                            {user.empID}
                        </p>
                    </div>

                    <span className={`ml-auto px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(user.status)}`}>
                        {user.status}
                    </span>
                </div>

            </div>

            {/* Personal Information */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-6">

                <h3 className="text-white font-semibold mb-5">
                    Personal Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    <div>
                        <p className="text-xs text-slate-400 mb-1">First Name</p>
                        <p className="text-sm text-white">{user.firstName || "N/A"}</p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Last Name</p>
                        <p className="text-sm text-white">{user.lastName || "N/A"}</p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Email</p>
                        <p className="text-sm text-white">{user.email || "N/A"}</p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Employee ID</p>
                        <p className="text-sm text-white">{user.empID || "N/A"}</p>
                    </div>

                </div>
            </div>

            {/* Account Information */}
            <div className="bg-[#111B25] border border-[#25313D] rounded-xl p-6">

                <h3 className="text-white font-semibold mb-5">
                    Account Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Role</p>
                        <p className="text-sm text-white">{user.role}</p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Warehouse</p>
                        <p className="text-sm text-white">
                            {user.warehouse?.name || "N/A"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Account Status</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(user.status)}`}>
                            {user.status}
                        </span>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 mb-1">Created At</p>
                        <p className="text-sm text-white">
                            {user.createdAt
                                ? new Date(user.createdAt).toLocaleDateString()
                                : "N/A"}
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default ViewUserPage;
