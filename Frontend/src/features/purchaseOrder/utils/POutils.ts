import type { POAction } from "../components/PoStatusMenu";

export const getActionDetails = (action: POAction) => {
    switch (action) {
        case "SUBMIT":
            return {
                title: "Submit for Approval",
                message: "Are you sure you want to submit this purchase order for approval?",
                confirmText: "Submit",
                variant: "warning" as const
            };

        case "APPROVE":
            return {
                title: "Approve Purchase Order",
                message: "Are you sure you want to approve this purchase order?",
                confirmText: "Approve",
                variant: "success" as const
            };

        case "CANCEL":
            return {
                title: "Cancel Purchase Order",
                message: "Are you sure you want to cancel this purchase order?",
                confirmText: "Cancel Order",
                variant: "danger" as const
            };

        case "DELETE":
            return {
                title: "Delete Purchase Order",
                message: "Are you sure you want to delete this purchase order? This action cannot be undone.",
                confirmText: "Delete",
                variant: "danger" as const
            };

        default:
            return null;
    }
};