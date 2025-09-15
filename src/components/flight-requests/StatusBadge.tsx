import { Badge } from "../ui/badge";

export function StatusBadge({ status, subStatus }: any) {
  const getStatusColor = () => {
    if (status === "approved") return "bg-green-100 text-green-800";
    if (status === "rejected") return "bg-red-100 text-red-800";
    if (status === "pending") return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  const getSubStatusColor = () => {
    if (subStatus === "Paid") return "bg-green-100 text-green-800";
    if (subStatus === "Failed") return "bg-red-100 text-red-800";
    if (subStatus === "Pending") return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  const getDisplayStatus = () => {
    if (status === "approved") return "Approved";
    if (status === "rejected") return "Rejected";
    if (status === "pending") return "Pending";
    return status;
  };

  return (
    <div className="flex flex-col space-y-1">
      <Badge className={getStatusColor()}>{getDisplayStatus()}</Badge>
      {subStatus && <Badge className={getSubStatusColor()}>{subStatus}</Badge>}
    </div>
  );
}
