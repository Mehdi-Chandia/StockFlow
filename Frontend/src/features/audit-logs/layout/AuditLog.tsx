import { History } from "lucide-react"
import PageHeader from "../../../components/common/PageHeader"
import { useEffect, useState } from "react"
import type { AuditLogFilters } from "../types/auditLog"
import type { IUser } from "../../user/types/user"
import axios from "axios"
import { getUsers } from "../../user/services/createUserService"
import AuditLogSearchSection from "../components/AuditLogSearchSection"
import ListAuditLogs from "../components/ListAuditLogs"

const AuditLog = () => {
    const [filters, setFilters]= useState<AuditLogFilters>({
        search: "",
        action: "",
        performedBy: "",
        entityType:"",
        date_range: ""
    })
    const [page, setPage]= useState(1);
    const [users, setUsers]= useState<IUser[]>([])

    // handle filter change
    const handleFilterChange= (filter:  Partial<AuditLogFilters>)=>{
        setFilters(prev=>({
            ...prev,
            ...filter
        }))
    setPage(1) }

    // fetch users
    useEffect(() => {
    const fetchUsers= async ()=>{
        try {
            const response= await getUsers();
            console.log("users", response.data.users);
            setUsers(response.data.users)

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching users ", error.response?.data);
            }
        }
    }

    fetchUsers()
    }, [])
    
 
  return (
    <div className="p-3">
        {/* page header */}
        <PageHeader
        icon={History}
        title="Audit Logs"
        description="Track system activities, monitor user actions, and review changes across the platform."
        />
        {/* search section */}
        <section>
            <AuditLogSearchSection
            filters={filters}
            onFilterChange={handleFilterChange}
            users={users}
            />
        </section>
        {/* list Audit logs */}
        <section className="mt-3">
            <ListAuditLogs
            page={page}
            setPage={setPage}
            filters={filters}
            />
        </section>
    </div>
  )
}

export default AuditLog