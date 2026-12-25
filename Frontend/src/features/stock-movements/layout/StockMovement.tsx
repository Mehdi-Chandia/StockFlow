import React, { useEffect, useState } from 'react'
import PageHeader from '../../../components/common/PageHeader'
import { ArrowLeftRight } from 'lucide-react'
import type { StockMovFilters } from '../types/stockMovement'
import type { IUser } from '../../user/types/user'
import type{ WarehouseI } from '../../warehouse/types/warehouse'
import { getUsers } from '../../user/services/createUserService'
import axios from 'axios'
import { getWarehousesForPO } from '../../warehouse/services/warehouseService'
import StockMovSearchSection from '../components/StockMovSearchSection'
import ListStockMovs from '../components/ListStockMovs'

const StockMovement = () => {
    const [filters, setFilters]=useState<StockMovFilters>({
        search:"",
        type:"",
        reason:"",
        performedBy:"",
        warehouseId:"",
        date_range:""
    })
    const [page, setPage]= useState(1);
    const [users, setUsers]= useState<IUser[]>([])
    const [warehouses, setWarehouses]= useState<WarehouseI[]>([])

    // handle filters change
    const handleFilterChange= (filter: Partial<StockMovFilters>)=>{
        setFilters(prev => ({
            ...prev,
            ...filter
        }))

        setPage(1)
    }

    useEffect(() => {
        // fetch users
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

     // fetch warehouses
    const fetchWarehouses = async () => {
    try {
      const response = await getWarehousesForPO();
      // console.log("warehouses", response.data.warehouses);
      setWarehouses(response.data.warehouses);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching warehouses", error.response?.data);
      }
    }
  };

    fetchUsers()
    fetchWarehouses()
    }, [])

  return (
    <div className='p-3'>
        {/* page header */}
     <PageHeader
      icon={ArrowLeftRight}
      title="Stock Movements"
      description="Track incoming, outgoing, and transferred stock across warehouses."
     />
     {/* search section */}
     <section>
        <StockMovSearchSection
        filters={filters}
        warehouses={warehouses}
        users={users}
        onFilterChange={handleFilterChange}
        />
     </section>
     {/* list stock movements */}
     <section className='mt-3'>
      <ListStockMovs
      page={page}
      setPage={setPage}
      filters={filters}
      />
     </section>
    </div>
  )
}

export default StockMovement