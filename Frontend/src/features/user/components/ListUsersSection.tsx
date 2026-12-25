import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserStatus, type IUser, type UserFilters } from "../types/user";
import type { Pagination } from "../../../types/globalTypes";
import axios from "axios";
import { listUsers } from "../services/createUserService";
import { Eye, UserCheck, UserX, Ban } from "lucide-react";

interface props {
    page: number;
    filters: UserFilters;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    onStatusClick: (user: IUser, status: UserStatus) => void;
    updatedUser: {
        userId: string;
        status: UserStatus;
    } | null;
}

const ListUsersSection = ({
    page,
    setPage,
    filters,
    onStatusClick,
    updatedUser
}: props) => {

    const navigate = useNavigate();

    const [users, setUsers] = useState<IUser[]>([]);
    const [pagination, setPagination] = useState<Pagination | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch users
    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);

            try {
                const response = await listUsers(filters, page, 7);

                setUsers(response.data.users);
                console.log("users", response.data.users);
                
                setPagination(response.data.pagination);

            } catch (error) {
                if (axios.isAxiosError(error)) {
                    console.log(
                        "error while fetching users",
                        error.response?.data
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [filters, page]);

    // Update user status locally
    useEffect(() => {
        if (!updatedUser) return;

        setUsers(current =>
            current.map(user =>
                user._id === updatedUser.userId
                    ? { ...user, status: updatedUser.status }
                    : user
            )
        );
    }, [updatedUser]);

    const getStatusStyle = (status: UserStatus) => {
        switch (status) {
            case UserStatus.ACTIVE:
                return "bg-emerald-500/10 text-emerald-400";

            case UserStatus.INACTIVE:
                return "bg-amber-500/10 text-amber-400";

            case UserStatus.BLOCKED:
                return "bg-red-500/10 text-red-400";

            default:
                return "bg-slate-500/10 text-slate-400";
        }
    };

    const getStatusActions = (user: IUser) => {
        const actions = [];

        if (user.status !== UserStatus.ACTIVE) {
            actions.push({
                status: UserStatus.ACTIVE,
                label: "Activate",
                icon: UserCheck,
                color: "text-emerald-400 hover:bg-emerald-500/10"
            });
        }

        if (user.status !== UserStatus.INACTIVE) {
            actions.push({
                status: UserStatus.INACTIVE,
                label: "Deactivate",
                icon: UserX,
                color: "text-amber-400 hover:bg-amber-500/10"
            });
        }

        if (user.status !== UserStatus.BLOCKED) {
            actions.push({
                status: UserStatus.BLOCKED,
                label: "Block",
                icon: Ban,
                color: "text-red-400 hover:bg-red-500/10"
            });
        }

        return actions;
    };

    return (
        <div className="bg-[#111B25] border border-[#25313D] rounded-2xl overflow-hidden">

            <div className="overflow-x-auto">
                <table className="w-full text-left">

                    <thead className="bg-[#0B1118] border-b border-[#25313D]">
                        <tr>
                            {[
                                "User",
                                "Role",
                                "Warehouse",
                                "Status",
                                "Actions"
                            ].map(heading => (
                                <th
                                    key={heading}
                                    className="px-5 py-4 text-xs font-semibold text-[#94A3B8] uppercase tracking-wider whitespace-nowrap"
                                >
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#25313D]">

                        {loading ? (
                            <tr>
                                <td colSpan={5} className="text-center py-10 text-[#94A3B8]">
                                    Loading users...
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-14">
                                    <p className="text-slate-300 font-medium">
                                        No users found
                                    </p>
                                    <p className="text-sm text-[#94A3B8] mt-1">
                                        Try changing your search or filters.
                                    </p>
                                </td>
                            </tr>
                        ) : (
                            users.map(user => (
                                <tr
                                    key={user._id}
                                    className="hover:bg-[#182431] transition-colors"
                                >

                                    {/* User */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-medium text-white">
                                            {user.firstName}
                                        </p>
                                        <p className="text-xs text-[#94A3B8] mt-1">
                                            {user.email}
                                        </p>
                                    </td>

                                    {/* Role */}
                                    <td className="px-5 py-4 text-sm text-slate-300 whitespace-nowrap">
                                        {user.role}
                                    </td>

                                    {/* Warehouse */}
                                    <td className="px-5 py-4 text-sm text-slate-300 whitespace-nowrap">
                                        {user.warehouse?.name ?? "N/A"}
                                    </td>

                                    {/* Status */}
                                    <td className="px-5 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(user.status)}`}>
                                            {user.status}
                                        </span>
                                    </td>

                                    {/* Actions */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-1">

                                            <button
                                                type="button"
                                                title="View User"
                                                onClick={() => navigate(`/users/${user._id}`)}
                                                className="p-2 rounded-lg text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                                            >
                                                <Eye size={17} />
                                            </button>

                                            {getStatusActions(user).map(action => {
                                                const Icon = action.icon;

                                                return (
                                                    <button
                                                        key={action.status}
                                                        type="button"
                                                        title={action.label}
                                                        onClick={() => onStatusClick(user, action.status)}
                                                        className={`p-2 rounded-lg transition-colors ${action.color}`}
                                                    >
                                                        <Icon size={17} />
                                                    </button>
                                                );
                                            })}

                                        </div>
                                    </td>

                                </tr>
                            ))
                        )}

                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {!loading && pagination && pagination.totalPages > 0 && (
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-4 border-t border-[#25313D]">

                    <p className="text-sm text-[#94A3B8]">
                        Showing page {pagination.page} of {pagination.totalPages}
                        {" "}({pagination.totalRecords} users)
                    </p>

                    <div className="flex items-center gap-3">

                        <button
                            disabled={!pagination.hasPrevPage}
                            onClick={() => setPage(prev => prev - 1)}
                            className="px-4 py-2 text-sm rounded-lg bg-[#25313D] text-slate-300 hover:bg-[#344454] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <button
                            disabled={!pagination.hasNextPage}
                            onClick={() => setPage(prev => prev + 1)}
                            className="px-4 py-2 text-sm rounded-lg bg-[#25313D] text-slate-300 hover:bg-[#344454] disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ListUsersSection;
