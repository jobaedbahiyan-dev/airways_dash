import { Badge } from '../ui/badge';


export function StatusBadge({ status }: { status: string }) {
  const getStatusColor = () => {
    if (status === "Active") return "bg-green-100 text-green-800";
    if (status === "Suspended") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-800";
  };

  return <Badge className={getStatusColor()}>{status}</Badge>;
}