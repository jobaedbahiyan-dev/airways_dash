import { CheckCircle, Clock, Play, XCircle } from 'lucide-react';
import { Badge } from '../ui/badge';

export function StatusBadge({ status }: any) {
  const getStatusColor = () => {
    if (status === "Canceled") return "bg-red-100 text-red-800";
    if (status === "Completed") return "bg-green-100 text-green-800";
    if (status === "In Progress") return "bg-emerald-100 text-emerald-800";
    if (status === "Scheduled") return "bg-blue-100 text-blue-800";
    return "bg-gray-100 text-gray-800";
  };

  const getIcon = () => {
    if (status === "Canceled") return <XCircle className="w-3 h-3" />;
    if (status === "Completed") return <CheckCircle className="w-3 h-3" />;
    if (status === "In Progress") return <Play className="w-3 h-3" />;
    if (status === "Scheduled") return <Clock className="w-3 h-3" />;
    return null;
  };

  return (
    <div className="flex items-center gap-1">
      {getIcon()}
      <Badge className={getStatusColor()}>{status}</Badge>
    </div>
  );
}