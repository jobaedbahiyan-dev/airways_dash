import { Badge } from '../ui/badge';


export function StatusBadge({ status, subStatus }: any) {
  const getStatusColor = () => {
    if (status === "Completed") return "bg-green-100 text-green-800";
    if (status === "Canceled") return "bg-red-100 text-red-800";
    if (status === "Pending") return "bg-yellow-100 text-yellow-800";
    if (status === "Confirmed") return "bg-blue-100 text-blue-800";
    return "bg-gray-100 text-gray-800";
  };

  const getSubStatusColor = () => {
    if (subStatus === "Paid") return "bg-green-100 text-green-800";
    if (subStatus === "Failed") return "bg-red-100 text-red-800";
    if (subStatus === "Pending") return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="flex flex-col space-y-1">
      <Badge className={getStatusColor()}>{status}</Badge>
      {subStatus && <Badge className={getSubStatusColor()}>{subStatus}</Badge>}
    </div>
  );
}