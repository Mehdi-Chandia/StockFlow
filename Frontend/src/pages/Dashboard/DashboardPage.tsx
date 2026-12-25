import InventoryOverview from "../../components/shared/InventoryOverview"
import PageHeader from "../../components/shared/DashboardPageHeader"
import RecentActivity from "../../components/shared/RecentActivity"
import StatCard from "../../components/shared/StatCard"
import TopProducts from "../../components/shared/TopProducts"
import WarehouseStockLevel from "../../components/shared/WarehouseStockLevel"
import { useEffect, useState } from "react"
import type { DashboardStats } from "../../types/globalTypes"
import axios from "axios"
import { getProductsForPO, getProductStats } from "../../features/product/services/productService"
import { getOrderStats } from "../../features/orders/service/order"
import { getShipmentStats } from "../../features/shipment/service/shipment"
import type { IInventory } from "../../features/inventory/types/inventory"
import { listInv } from "../../features/inventory/services/inventoryService"
import type { IAuditLog } from "../../features/audit-logs/types/auditLog"
import { getAuditLogs } from "../../features/audit-logs/service/auditLog"
import type { IProduct } from "../../features/product/types/product"
import type { WarehouseI } from "../../features/warehouse/types/warehouse"
import { getWarehousesForPO } from "../../features/warehouse/services/warehouseService"


const DashboardPage = () => {
  const [dashboardStats, setDashboardStats]= useState<DashboardStats>({
    totoalProds: 0,
    totalOrders: 0,
    totalShipments: 0
  })
  const [inventories, setInventories]= useState<IInventory[]>([])
  const [auditLogs, setAuditLogs]= useState<IAuditLog[]>([])
  const [products, setProducts]= useState<IProduct[]>([])
  const [warehouses, setWarehouses]= useState<WarehouseI[]>([])

  // get inventories
  const getInv= async ()=>{
    try {
      const response= await listInv()
      // console.log("inv", response.data);
      setInventories(response.data.inventories)
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching inventories", error.response?.data);
      }
    }
  }

  // get audit logs
  const getALs= async ()=>{
    try {
      const response= await getAuditLogs()
      // console.log("res", response.data.audits);
      setAuditLogs(response.data.audits)
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching audit logs", error.response?.data);
      }
    }
  }

  // get warehouses
  const getWHs= async ()=>{
    try {
      const response = await getWarehousesForPO()
      // console.log("wh", response.data);
      setWarehouses(response.data.warehouses)
      
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching warehouses", error.response?.data);
      }
    }
  }

  // get products
  const getProds= async ()=>{
    try {
      const response= await getProductsForPO()
      // console.log("prods", response.data);
      setProducts(response.data.products)

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching products", error.response?.data);
      }
    }
  }

  // get the stats
  useEffect(() => {
  const getStats= async ()=>{
    try {
      const [
        productsResponse,
        ordersResponse,
        shipmentsResponse,
      ]= await Promise.all([
        getProductStats(),
        getOrderStats(),
        getShipmentStats()
      ])

      setDashboardStats({
        totoalProds: productsResponse.data.totalProducts,
        totalOrders: ordersResponse.data.totalOrders,
        totalShipments: shipmentsResponse.data.totalShipments
      })

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("error while fetching dashboard stats", error.response?.data);
      }
    }
  }

  // function calls
  getStats()
  getInv()
  getALs()
  getWHs()
  getProds()
  }, [])

  return (
    <div className="p-3">
          {/* Page Header */}
            <section>
                <PageHeader/>
            </section>
            {/* Stat Cards */}
           <section>
                <StatCard
                stats={dashboardStats}
                />
            </section>
            {/* inventory overview and recent activity section */}
            <section className="flex gap-3">
               <div className="w-[70%] "> <InventoryOverview inventories={inventories}/></div>
                <div className="w-[26%]"><RecentActivity activities={auditLogs}/></div>
            </section>
            {/* Top products and warehouse stock level */}
            <section className="flex mt-4 gap-1">
                <div className="w-[36%]"> <WarehouseStockLevel warehouses={warehouses}/> </div>
               <div className="w-[60%] "> <TopProducts prods={products}/> </div>
            </section>
    </div>
  )
}

export default DashboardPage