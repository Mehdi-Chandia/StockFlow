import { useState } from "react";
import ShipmentHistory from "./tabs/ShipmentHistory";
import PendingPO from "./tabs/PendingPO";

const ShipmentTabs = () => {
    const [activeTab, setActiveTab] = useState<"history" | "pending">("history");

    return (
        <div>
            <div className="flex gap-6 border-b border-[#25313D]">
                <button
                    onClick={() => setActiveTab("history")}
                    className={`pb-3 text-sm font-medium ${
                        activeTab === "history"
                            ? "text-cyan-400 border-b-2 border-cyan-400"
                            : "text-gray-400"
                    }`}
                >
                    Shipment History
                </button>

                <button
                    onClick={() => setActiveTab("pending")}
                    className={`pb-3 text-sm font-medium ${
                        activeTab === "pending"
                            ? "text-cyan-400 border-b-2 border-cyan-400"
                            : "text-gray-400"
                    }`}
                >
                    Pending Receipts
                </button>
            </div>

            <div className="mt-6">
                {activeTab === "history" ? (
                    <div>
                        {/* Shipment history content */}
                        <ShipmentHistory/>
                    </div>
                ) : (
                    <div>
                        {/* Pending receipts content */}
                        <PendingPO/>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShipmentTabs;