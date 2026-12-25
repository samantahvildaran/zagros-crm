import { useSearchParams } from "react-router-dom";
import { PurchaseOrderForm } from "./purchaseOrderAdd";
import { findPurchaseOrder, PURCHASE_ORDERS } from "./purchaseOrdersData";

// Edit Purchase Order: the Add form prefilled from the PO in ?po= (the list's Edit links pass it; PO-8821
// without one).
const PurchaseOrderEdit = () => {
  const [params] = useSearchParams();
  const po = findPurchaseOrder(params.get("po")) ?? PURCHASE_ORDERS[0];
  return <PurchaseOrderForm key={po.no} po={po} />;
};

export default PurchaseOrderEdit;
