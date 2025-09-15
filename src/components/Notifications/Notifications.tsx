import { Search } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

// Define types
interface Alert {
  id: string;
  priority: "High" | "Critical" | "Info";
  timestamp: string;
  message: string;
}

interface Log {
  timestamp: string;
  admin: string;
  action: string;
  entity: string;
  ipAddress: string;
}

const alerts: Alert[] = [
  {
    id: "1",
    priority: "High",
    timestamp: "2025-05-10 15:30",
    message: "New booking request submitted by Carla Rivera (Jet #NF209)",
  },
  {
    id: "2",
    priority: "Critical",
    timestamp: "2025-05-10 15:15",
    message: "Payment processing error on Booking ID #JX503",
  },
  {
    id: "3",
    priority: "Info",
    timestamp: "2025-05-10 14:45",
    message: 'Operator "AeroLux" added new aircraft (Heavy Jet)',
  },
];

const logs: Log[] = [
  {
    timestamp: "2025-05-10 14:52",
    admin: "Ahmad Admin",
    action: "Updated flight price for Jet #A209",
    entity: "Aircraft Fleet",
    ipAddress: "192.168.2.10",
  },
  {
    timestamp: "2025-05-10 14:30",
    admin: "Kevin Admin",
    action: "Suspended user Carla Rivera",
    entity: "Client Profile",
    ipAddress: "192.168.5.20",
  },
  {
    timestamp: "2025-05-10 14:01",
    admin: "Sarah Admin",
    action: 'Created new operator profile "SkyLux"',
    entity: "Operator Directory",
    ipAddress: "192.168.3.22",
  },
];

export default function Notifications() {
  const [selectedAlerts, setSelectedAlerts] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [alertType, setAlertType] = useState("All");
  const [priority, setPriority] = useState("All");
  const [status, setStatus] = useState("All");

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedAlerts(new Set(alerts.map((a) => a.id)));
    } else {
      setSelectedAlerts(new Set());
    }
  };

  const handleSelectAlert = (id: string) => {
    const newSelected = new Set(selectedAlerts);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedAlerts(newSelected);
  };

  const isAnySelected = selectedAlerts.size > 0;

  return (
    <div className="space-y-6  min-h-screen">
      <div>
        <h1 className="text-3xl font-bold">System Alerts & Activity Logs</h1>
        <p className="text-muted-foreground">
          Monitor system notifications and administrative actions
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-500">Total Alerts</p>
            <p className="text-2xl font-bold">156</p>
          </CardContent>
        </Card>
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-500">Unread</p>
            <p className="text-2xl font-bold">12</p>
          </CardContent>
        </Card>
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-500">Critical Alerts</p>
            <p className="text-2xl font-bold">3</p>
          </CardContent>
        </Card>
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-500">
              Admin Actions Today
            </p>
            <p className="text-2xl font-bold">45</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={alertType} onValueChange={setAlertType}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Alert Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Booking">Booking</SelectItem>
              <SelectItem value="Payment">Payment</SelectItem>
              <SelectItem value="System">System</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Critical">Critical</SelectItem>
              <SelectItem value="Info">Info</SelectItem>
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Read">Read</SelectItem>
              <SelectItem value="Unread">Unread</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="px-3 py-1">
            Reset Filters
          </Button>
        </div>
      </div>

      {/* System Notifications */}
      <Card className="border">
        <CardHeader>
          <CardTitle>System Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start justify-between p-4 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-20 h-5 flex items-center justify-center text-xs font-semibold rounded-full ${
                      alert.priority === "High"
                        ? "bg-orange-100 text-orange-800"
                        : alert.priority === "Critical"
                        ? "bg-red-100 text-red-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {alert.priority}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{alert.timestamp}</div>
                    <div className="text-sm text-gray-700">{alert.message}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-1">
                  Mark as Read
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activity Logs */}
      <Card className="border">
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Admin</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log, index) => (
                <TableRow key={index}>
                  <TableCell>{log.timestamp}</TableCell>
                  <TableCell>{log.admin}</TableCell>
                  <TableCell>{log.action}</TableCell>
                  <TableCell>{log.entity}</TableCell>
                  <TableCell>{log.ipAddress}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-4">
        <Button variant="outline">Export Logs</Button>
        <Button>Mark All as Read</Button>
      </div>
    </div>
  );
}
