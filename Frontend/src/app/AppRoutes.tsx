import { Route, Routes } from "react-router-dom"
import DashboardLayout from "../layout/DashboardLayout"
import Product from "../features/product/pages/ProductPage"
import Inventory from "../features/inventory/layout/Inventory"
import DashboardPage from "../pages/Dashboard/DashboardPage"
import LoginPage from "../features/auth/pages/LoginPage"
import VerifyOtpPage from "../features/auth/pages/VerifyOtpPage"
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage"
import ResetPasswordPage from "../features/auth/pages/ResetPasswordPage"
import CreateUserPage from "../features/user/pages/CreateUserPage"
import ProtectedRoute from "../components/shared/ProtectedRoute"
import ViewProductPage from "../features/product/pages/ViewProductPage"
import EditProductPage from "../features/product/pages/EditProductPage"
import CreateProductPage from "../features/product/pages/CreateProduct"
import WareHousePage from "../features/warehouse/layout/WareHousePage"
import ViewWareHousePage from "../features/warehouse/pages/ViewWareHousePage"
import EditWareHousePage from "../features/warehouse/pages/EditWareHousePage"
import CreateWareHousePage from "../features/warehouse/pages/CreateWareHousePage"
import ViewInventoryPage from "../features/inventory/pages/ViewInventoryPage"
import EditInventoryPage from "../features/inventory/pages/AdjustInventoryPage"
import CreateInventoryPage from "../features/inventory/pages/CreateInventoryPage"
import PurchaseOrder from "../features/purchaseOrder/layout/PurchaseOrder"
import ViewPO from "../features/purchaseOrder/pages/ViewPO"
import CreatePO from "../features/purchaseOrder/pages/CreatePO"
import Supplier from "../features/supplier/layout/Supplier"
import ViewSupplier from "../features/supplier/pages/ViewSupplier"
import CreateSupplierPage from "../features/supplier/pages/CreateSupplierPage"
import Shipment from "../features/shipment/layout/Shipment"
import ViewShipment from "../features/shipment/pages/ViewShipment"
import ReceiveShipmentPage from "../features/shipment/pages/ReceiveShipmentPage"

const AppRoutes = () => {
  return (
   
      <Routes>
            {/* <Route path="/" element={<Home/>}/> */}
        <Route element={<ProtectedRoute/>}>
          <Route path="/" element= {<DashboardLayout/>}>
             <Route path="dashboard" element={<DashboardPage/>}/>
             <Route path="products" element={<Product/>}/>
             <Route path="inventory" element={<Inventory/>}/>
             <Route path="warehouse" element={<WareHousePage/>}/>
             <Route path="purchase-order" element={<PurchaseOrder/>}/>
             <Route path="suppliers" element={<Supplier/>}/>
             <Route path="shipments" element={<Shipment/>}/>

          </Route>
          {/* product's routes */}
          <Route path="/products/:productId" element={<ViewProductPage/>}/>
          <Route path="/products/:productId/edit" element={<EditProductPage/>}/>
          <Route path="/products/create" element={<CreateProductPage/>}/>
          {/* warehouse's routes */}
          <Route path="/warehouses/:warehouseId" element={<ViewWareHousePage/>}/>
          <Route path="/warehouses/:warehouseId/edit" element={<EditWareHousePage/>}/>
          <Route path="/warehouses/create" element={<CreateWareHousePage/>}/>
          {/* inventory routes */}
          <Route path="/inventory/:inventoryId" element={<ViewInventoryPage/>}/>
          <Route path="/inventory/:inventoryId/edit" element={<EditInventoryPage/>}/>
          <Route path="/inventory/create" element={<CreateInventoryPage/>}/>
          {/* PO routes */}
          <Route path="/purchase-order/:poId" element={<ViewPO/>}/>
          <Route path="/purchase-order/create" element={<CreatePO/>}/>
          {/* Supplier routes */}
          <Route path="/suppliers/create" element={<CreateSupplierPage/>}/>
          <Route path="/suppliers/:supplierId" element={<ViewSupplier/>}/>
          {/* shipment routes */}
          <Route path="/shipments/:shipmentId" element={<ViewShipment/>}/>
          <Route path="/shipments/receive/:poId" element={<ReceiveShipmentPage/>}/>

        </Route>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/verify-otp" element={<VerifyOtpPage/>}/>
          <Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
          <Route path="/reset-password/:token" element={<ResetPasswordPage/>}/>
          <Route path="/create-user" element={<CreateUserPage/>}/>
      </Routes>
   
  )
}

export default AppRoutes;