import { useState } from "react";
import { useParams } from "react-router-dom"
import type { IPurchaseOrder } from "../types/PurchaseOrder";
import axios from "axios";
import { getPO } from "../services/purchaseOrder";

const ViewPO = () => {
    const {poId}= useParams();

    const [purchaseOrder, setPurchaseOrder]=useState<IPurchaseOrder | null>(null)
    const [loading, setLoading]= useState(false)

    const fetchPO= async()=>{
        if (!poId) return;
        setLoading(true)
        try {
            const response= await getPO(poId);
            console.log("PO", response.data);
            
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("error while fetching po ", error.response?.data);
            }
        }finally{
            setLoading(false)
        }
    }
    
  return (
    <div>ViewPO</div>
  )
}

export default ViewPO