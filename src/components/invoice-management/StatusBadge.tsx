import { Badge } from "../../components/ui/badge";

export function StatusBadge({ status }: { status: string }) {
  const getStatusColor = () => {
    if (status === "Paid") return "bg-green-100 text-green-800";
    if (status === "Pending") return "bg-yellow-100 text-yellow-800";
    if (status === "Overdue") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-800";
  };

  return <Badge className={getStatusColor()}>{status}</Badge>;
}