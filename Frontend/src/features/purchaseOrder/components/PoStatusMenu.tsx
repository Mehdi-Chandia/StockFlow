
import { useState } from "react";
import { MoreVertical } from "lucide-react";
import { PurchaseOrderStatus } from "../types/PurchaseOrder";

interface Props {
  status: PurchaseOrderStatus;
  onAction: (action: POAction) => void;
}

export type POAction =
  | "SUBMIT"
  | "APPROVE"
  | "CANCEL"
  | "RECEIVE"
  | "DELETE";

const POStatusMenu = ({ status, onAction }: Props) => {
  const [showStatus, setShowStatus] = useState(false);

  const getActions = (): POAction[] => {
    switch (status) {
      case "DRAFT":
        return ["SUBMIT", "DELETE"];

      case "PENDING":
        return ["APPROVE", "CANCEL"];

      case "APPROVED":
        return ["RECEIVE", "CANCEL"];

      default:
        return [];
    }
  };

  const actions = getActions();

  // No menu for RECEIVED or CANCELLED
  if (actions.length === 0) {
    return null;
  }

  const handleAction = (action: POAction) => {
    setShowStatus(false);
    onAction(action);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowStatus((prev) => !prev)}
        className="p-2 rounded-lg text-slate-400 hover:bg-[#25313D] hover:text-white"
      >
        <MoreVertical size={20} />
      </button>

      {showStatus && (
        <div className="absolute right-0 top-10 z-50 w-48 rounded-lg border border-[#2A3036] bg-[#111B25] shadow-xl">

          {actions.map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => handleAction(action)}
              className="block w-full px-4 py-2.5 text-left text-sm text-slate-300 hover:bg-[#25313D] hover:text-white"
            >
              {action === "SUBMIT" && "Submit for Approval"}
              {action === "APPROVE" && "Approve"}
              {action === "CANCEL" && "Cancel"}
              {action === "RECEIVE" && "Receive"}
              {action === "DELETE" && "Delete"}
            </button>
          ))}

        </div>
      )}
    </div>
  );
};

export default POStatusMenu;
