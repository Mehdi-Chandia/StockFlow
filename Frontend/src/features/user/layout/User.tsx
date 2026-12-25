import { UserRound } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import UserStatCardSection from "../components/UserStatCardSection";
import { useEffect, useState } from "react";
import { UserStatus, type IUser, type UserFilters, type UserStats } from "../types/user";
import { getWarehousesForPO } from "../../warehouse/services/warehouseService";
import type { WarehouseI } from "../../warehouse/types/warehouse";
import axios from "axios";
import { getUserStats, updateStatus } from "../services/createUserService";
import { toast } from "react-toastify";
import UserSearchSection from "../components/UserSearchSection";
import ConfirmationModal from "../../../components/common/ConfirmationModal";
import ListUsersSection from "../components/LIstUsersSection";

const User = () => {
    const [filters, setFilters]= useState<UserFilters>({
        search: "",
        warehouseId:"",
        status:"",
        role:""
    })
    const [page, setPage]= useState(1);
    const [warehouses, setWarehouses]= useState<WarehouseI[]>([])
    const [statusModal, setStatusModal]= useState<{user:IUser, status:UserStatus} | null>(null);
    const [updatedUser, setUpdatedUser]= useState<{userId: string, status: UserStatus} | null>(null)
    const [statusLoading, setStatusLoading]= useState(false)
    const [userStats, setUserStats]= useState<UserStats>({
      totalUsers: 0,
      activeUsers: 0,
      inactiveUsers: 0,
      newUsersLastMonth: 0
    })

    // handle filters change 
    const handleFiltersChange= (filter : Partial<UserFilters>)=>{
        setFilters(prev=>({
            ...prev,
            ...filter
        }))
        setPage(1)
    }

    // handle status click
    const handleStatusClick= (user:IUser, status:UserStatus)=>{
      setStatusModal({
        user,
        status
      })
    }

    // confirm status
    const handleConfirmStatus= async ()=>{
      if (!statusModal) return;
      const {status, user}= statusModal;
      setStatusLoading(true)

      try {
        const response= await updateStatus(user._id!, status)
        setUpdatedUser({
          userId: user._id!,
          status: status
      })
        
      toast.success("user status updated successfully!")
      setStatusModal(null);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log("error while updating the status of user", error.response?.data);
        }
      }finally{
        setStatusLoading(false)
      }
    }

    useEffect(() => {
      // ger warehouses
        const fetchWarehouses = async () => {
          try {
            const data = await getWarehousesForPO();
            console.log("warehouse data ", data.data.warehouses);
    
            setWarehouses(data.data.warehouses);
          } catch (error) {
            console.error("Failed to fetch warehouses:", error);
          } 
        };

        // get stats

        const getStats= async ()=>{
          try {
            const response= await getUserStats()
            setUserStats(response.data)

          } catch (error) {
            console.error("Failed to fetch stats:", error);
          } 
        };

        getStats()
        fetchWarehouses();
      }, []);


  return (

    <div className="p-4">
      {/* status modal */}
      {statusModal && (
    <ConfirmationModal
        title={
            statusModal.status === UserStatus.ACTIVE
                ? "Activate User"
                : statusModal.status === UserStatus.INACTIVE
                ? "Deactivate User"
                : "Block User"
        }
        message={
            statusModal.status === UserStatus.ACTIVE
                ? "Are you sure you want to activate this user?"
                : statusModal.status === UserStatus.INACTIVE
                ? "Are you sure you want to deactivate this user?"
                : "Are you sure you want to block this user? They will no longer be able to access the system."
        }
        itemName={statusModal.user.firstName}
        confirmText={
            statusModal.status === UserStatus.ACTIVE
                ? "Yes, Activate"
                : statusModal.status === UserStatus.INACTIVE
                ? "Yes, Deactivate"
                : "Yes, Block"
        }
        variant={
            statusModal.status === UserStatus.ACTIVE
                ? "success"
                : statusModal.status === UserStatus.INACTIVE
                ? "warning"
                : "danger"
        }
        loading={statusLoading}
        onConfirm={handleConfirmStatus}
        onClose={() => setStatusModal(null)}
    />
)}

      {/* page header */}
      <PageHeader
        icon={UserRound}
        title="User Management"
        description="Manage system users, monitor account activity, and control user access."
        buttonText="Add User"
        buttonPath="/users/create"
      />

      {/* stat cards */}
      <section>
        <UserStatCardSection 
        stats={userStats}
        />
      </section>
      {/* search section */}
      <section>
        <UserSearchSection
        filters={filters}
        warehouses={warehouses}
        onFilterChange={handleFiltersChange}
        />
      </section>
      {/* list users */}
      <section className="mt-3">
        <ListUsersSection
        page={page}
        setPage={setPage}
        filters={filters}
        updatedUser={updatedUser}
        onStatusClick={handleStatusClick}
        />
      </section>
    </div>
  );
};

export default User;
