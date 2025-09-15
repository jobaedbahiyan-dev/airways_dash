import { Calendar, Eye, Plus, Search } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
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
import { Checkbox } from "../ui/checkbox";

// Define types
interface Operator {
  id: string;
  name: string;
  companyName: string;
  location: string;
  status: "Verified" | "Pending" | "Rejected";
  aircraftListed: number;
  joinedOn: string;
}

const operators: Operator[] = [
  {
    id: "JO-001",
    name: "JetOps USA",
    companyName: "JetOps Inc.",
    location: "Miami, FL, USA",
    status: "Verified",
    aircraftListed: 12,
    joinedOn: "Jan 10, 2024",
  },
  {
    id: "SH-001",
    name: "SkyHeli Corp",
    companyName: "SkyHeli",
    location: "São Paulo, BR",
    status: "Pending",
    aircraftListed: 3,
    joinedOn: "Feb 2, 2024",
  },
  {
    id: "AL-001",
    name: "AeroLux Europe",
    companyName: "AeroLux AG",
    location: "Zurich, CH",
    status: "Verified",
    aircraftListed: 5,
    joinedOn: "Dec 15, 2023",
  },
];

export default function ManageOperators() {
  const [selectedOperators, setSelectedOperators] = useState<Set<string>>(
    new Set()
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedOperators(new Set(operators.map((o) => o.id)));
    } else {
      setSelectedOperators(new Set());
    }
  };

  const handleSelectOperator = (id: string) => {
    const newSelected = new Set(selectedOperators);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedOperators(newSelected);
  };

  const isAnySelected = selectedOperators.size > 0;

  return (
    <div className="space-y-6  min-h-screen">
      <div>
        <h1 className="text-3xl font-bold">Manage Operators</h1>
        <p className="text-muted-foreground">
          View and manage all registered operators
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Total Operators</p>
          <p className="text-2xl font-bold">180</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Verified</p>
          <p className="text-2xl font-bold">136</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Pending Approval</p>
          <p className="text-2xl font-bold">32</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Rejected</p>
          <p className="text-2xl font-bold">12</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search operators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={regionFilter} onValueChange={setRegionFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="North America">North America</SelectItem>
              <SelectItem value="South America">South America</SelectItem>
              <SelectItem value="Europe">Europe</SelectItem>
              <SelectItem value="Asia">Asia</SelectItem>
              <SelectItem value="Africa">Africa</SelectItem>
              <SelectItem value="Oceania">Oceania</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Verified">Verified</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="mm/dd/yyyy"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="px-3 py-1">
            Reset Filters
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-4">
                <Checkbox
                  checked={
                    selectedOperators.size === operators.length &&
                    operators.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Operator</TableHead>
              <TableHead>Company Name</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Aircraft Listed</TableHead>
              <TableHead>Joined On</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {operators.map((operator) => (
              <TableRow key={operator.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedOperators.has(operator.id)}
                    onCheckedChange={() => handleSelectOperator(operator.id)}
                  />
                </TableCell>
                <TableCell className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                    {operator.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{operator.name}</div>
                    <div className="text-sm text-gray-500">{operator.id}</div>
                  </div>
                </TableCell>
                <TableCell>{operator.companyName}</TableCell>
                <TableCell>{operator.location}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      operator.status === "Verified"
                        ? "bg-green-100 text-green-800"
                        : operator.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }
                  >
                    {operator.status}
                  </Badge>
                </TableCell>
                <TableCell>{operator.aircraftListed}</TableCell>
                <TableCell>{operator.joinedOn}</TableCell>
                <TableCell className="flex gap-1">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  {operator.status === "Pending" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-blue-700 hover:bg-blue-800 text-white"
                    >
                      Approve
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-4">
        <Button variant="outline">Export List</Button>
        <Button>
          <Plus className="w-4 h-4 mr-1" /> Add New Operator
        </Button>
      </div>
    </div>
  );
}
