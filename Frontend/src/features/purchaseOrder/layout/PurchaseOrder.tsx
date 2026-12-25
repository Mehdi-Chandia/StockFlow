import PageHeader from "../../../components/common/PageHeader";
import { ShoppingCart } from "lucide-react";
import PurchaseOrderCards from "../components/PurchaseOrderCards";
import { useEffect, useState } from "react";
import { PurchaseOrderStatus, type IPurchaseOrderList, type PoFilters, type PoStats } from "../types/PurchaseOrder";
import PoSearchSection from "../components/PoSearchSection";
import type { POAction } from "../components/PoStatusMenu";
import { useNavigate } from "react-router-dom";
import PoListSection from "../components/PoListSection";
import { getActionDetails } from "../utils/POutils";
import ConfirmationModal from "../../../components/common/ConfirmationModal";
import { approvePO, cancelPO, getPoStats, submitPO } from "../services/purchaseOrder";
import axios from "axios";


const PurchaseOrder = () => {
    const [filters, setFilters]=useState<PoFilters>({
        search: "",
        status: "",
        warehouseId: ""
    })

    const [page, setPage]=useState(1);
    const [selectedPo, setSelectedPo]=useState<IPurchaseOrderList | null>(null)
    const [selectedAction, setSelectedAction]=useState<POAction | null>(null)
    const [actionLoading, setActionLoading]=useState(false)
    const [updatedPO, setUpdatedPO]=useState<{poId:string, status:PurchaseOrderStatus} | null>(null)
    const [PoStats, setPoStats]= useState<PoStats>({
      totalPO: 0,
      pendingPO: 0,
      cancelledPO: 0,
      receivedPO: 0
    })

    const navigate=useNavigate();

    // handle filters change
    const handleFiltersChange=(filter: PoFilters)=>{
        setFilters(filter)
        setPage(1)
    }


    // handle PO actions
    const handlePOAction= (po: IPurchaseOrderList, action: POAction)=>{
      setSelectedPo(po)
      setSelectedAction(action)
    }

    // handle confirm action
    const handleConfirmAction=async ()=>{
      if (!selectedPo?._id || !selectedAction) return;
      setActionLoading(true)

      try {
        switch (selectedAction) {
          case "SUBMIT":
            await submitPO(selectedPo._id);
            setUpdatedPO({
              poId: selectedPo._id,
              status: PurchaseOrderStatus.SUBMITTED
            })
            break;

          case "CANCEL":
            await cancelPO(selectedPo._id);
            setUpdatedPO({
              poId: selectedPo._id,
              status: PurchaseOrderStatus.CANCELLED
            })
            break;
          case "APPROVE":
            await approvePO(selectedPo._id);  
            setUpdatedPO({
              poId: selectedPo._id,
              status: PurchaseOrderStatus.APPROVED
            })
            break;

          default:
            break;
        }
         setSelectedPo(null);
         setSelectedAction(null);
        
      } catch (error) {
        if (axios.isAxiosError(error)) {
        console.log("error while updating the statu of POs", error.response?.data);
        }
      }finally{
        setActionLoading(false)
      }
    }


    // get PO stats
    useEffect(() => {
    const getStats= async ()=>{
      try {
        const response = await getPoStats()
        setPoStats(response.data)
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log("error while fetching PO stats", error.response?.data);
        }
      }
    }
    getStats()
    }, [])

  return (
    <div className="p-4">
      {/* confirmation modal */}
      {selectedPo && selectedAction && (() => {
    const details = getActionDetails(selectedAction);

    if (!details) return null;

    return (
        <ConfirmationModal
            title={details.title}
            message={details.message}
            itemName={selectedPo.poId}
            confirmText={details.confirmText}
            variant={details.variant}
            onConfirm={handleConfirmAction}
            onClose={() => {
                setSelectedPo(null);
                setSelectedAction(null);
            }}
        />
    );
})()}
      {/* header */}
      <section>
        <PageHeader
          icon={ShoppingCart}
          title="Purchase Orders"
          description="Create and manage supplier purchase orders, track order statuses, and monitor incoming stock."
          buttonText="Create Purchase Order"
          buttonPath="/purchase-order/create"
        />
      </section>
      {/* stat cards */}
      <section>
        <PurchaseOrderCards
        stats={PoStats}
        />
      </section>
      {/* search section */}
      <section className="mt-3">
        <PoSearchSection
        filters={filters}
        onFiltersChange={handleFiltersChange}
        />
      </section>
      {/* list all the POS */}
      <section className="p-4 mt-3">
        <PoListSection
        page={page}
        setPage={setPage}
        filters={filters}
        onPOAction={handlePOAction}
        onView={(po) => navigate(`/purchase-order/${po._id}`)}
        updatedPO={updatedPO}
        />
      </section>
    </div>
  );
};

export default PurchaseOrder;
