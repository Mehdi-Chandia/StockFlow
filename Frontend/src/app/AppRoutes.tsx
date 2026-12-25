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
import Order from "../features/orders/layout/Order"
import CreateOrderPage from "../features/orders/pages/CreateOrderPage"
import ViewOrderPage from "../features/orders/pages/ViewOrderPage"
import Invoice from "../features/invoices/layout/Invoice"
import ViewInvoicePage from "../features/invoices/pages/ViewInvoicePage"
import User from "../features/user/layout/User"
import ViewUserPage from "../features/user/pages/ViewUserPage"
import AuditLog from "../features/audit-logs/layout/AuditLog"
import ViewAuditLogPage from "../features/audit-logs/pages/ViewAuditLogPage"
import StockMovement from "../features/stock-movements/layout/StockMovement"
import ViewStockMovPage from "../features/stock-movements/pages/ViewStockMovPage"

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
             <Route path="orders" element={<Order/>}/>
             <Route path="invoices" element={<Invoice/>}/>
             <Route path="users" element={<User/>}/>
             <Route path="audit-logs" element={<AuditLog/>}/>
             <Route path="stock-movements" element={<StockMovement/>}/>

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
          {/* order routes */}
          <Route path="/orders/create" element={<CreateOrderPage/>}/>
          <Route path="/orders/:orderId" element={<ViewOrderPage/>}/>
          {/* invoice routes */}
          <Route path="/invoices/:invoiceId/view" element={<ViewInvoicePage/>}/>
          {/* users routes */}
          <Route path="/users/create" element={<CreateUserPage/>}/>
          <Route path="/users/:userId" element={<ViewUserPage/>}/>
          {/* audit log routes */}
          <Route path="/audit-logs/:auditId" element={<ViewAuditLogPage/>}/>
          {/* stock movements routes */}
          <Route path="/stock-movements/:id" element={<ViewStockMovPage/>}/>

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