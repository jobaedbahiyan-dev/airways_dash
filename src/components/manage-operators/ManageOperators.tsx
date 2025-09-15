import { Calendar, Eye, Plus, Search, MessageSquare, User } from "lucide-react";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Checkbox } from "../ui/checkbox";
import { ScrollArea } from "../ui/scroll-area";

// Define types
interface Operator {
  id: string;
  name: string;
  companyName: string;
  location: string;
  status: "Verified" | "Pending" | "Rejected";
  aircraftListed: number;
  joinedOn: string;
  email: string;
  phone: string;
  languages: string;
  timezone: string;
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
    email: "operations@jetops.com",
    phone: "+1 (555) 123-4567",
    languages: "English, Spanish",
    timezone: "EST",
  },
  {
    id: "SH-001",
    name: "SkyHeli Corp",
    companyName: "SkyHeli",
    location: "São Paulo, BR",
    status: "Pending",
    aircraftListed: 3,
    joinedOn: "Feb 2, 2024",
    email: "contact@skyheli.com",
    phone: "+55 (11) 9876-5432",
    languages: "Portuguese, English",
    timezone: "BRT",
  },
  {
    id: "AL-001",
    name: "AeroLux Europe",
    companyName: "AeroLux AG",
    location: "Zurich, CH",
    status: "Verified",
    aircraftListed: 5,
    joinedOn: "Dec 15, 2023",
    email: "info@aerolux.ch",
    phone: "+41 44 123 4567",
    languages: "German, English, French",
    timezone: "CET",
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
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(
    null
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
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

  // Filter operators
  const getFilteredOperators = () => {
    let filtered = operators;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (operator) =>
          operator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          operator.companyName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          operator.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          operator.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply region filter
    if (regionFilter !== "All") {
      filtered = filtered.filter((operator) => {
        const location = operator.location.toLowerCase();
        if (regionFilter === "North America") {
          return (
            location.includes("usa") ||
            location.includes("canada") ||
            location.includes("mexico")
          );
        } else if (regionFilter === "South America") {
          return (
            location.includes("br") ||
            location.includes("argentina") ||
            location.includes("chile")
          );
        } else if (regionFilter === "Europe") {
          return (
            location.includes("ch") ||
            location.includes("uk") ||
            location.includes("france")
          );
        } else if (regionFilter === "Asia") {
          return (
            location.includes("jp") ||
            location.includes("cn") ||
            location.includes("sg")
          );
        } else if (regionFilter === "Africa") {
          return (
            location.includes("za") ||
            location.includes("ng") ||
            location.includes("eg")
          );
        } else if (regionFilter === "Oceania") {
          return location.includes("au") || location.includes("nz");
        }
        return true;
      });
    }

    // Apply status filter
    if (statusFilter !== "All") {
      filtered = filtered.filter(
        (operator) => operator.status === statusFilter
      );
    }

    return filtered;
  };

  const filteredOperators = getFilteredOperators();

  const handleViewOperator = (operator: Operator) => {
    setSelectedOperator(operator);
    setIsSheetOpen(true);
  };

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manage Operators</h1>
          <p className="text-muted-foreground">
            View and manage all registered operators
          </p>
        </div>
        <div className="flex justify-end gap-3 mt-4 ">
          <Button
            variant="outline"
            disabled={!isAnySelected}
            className="cursor-pointer h-9"
          >
            Export List
          </Button>
          <Button className="cursor-pointer bg-primaryColor hover:bg-primaryColor/90 h-9">
            <Plus className="w-4 h-4 mr-1" /> Add New Operator
          </Button>
        </div>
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
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1 cursor-pointer"
            onClick={() => {
              setSearchTerm("");
              setRegionFilter("All");
              setStatusFilter("All");
              setDateFilter("");
            }}
          >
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
                    selectedOperators.size === filteredOperators.length &&
                    filteredOperators.length > 0
                  }
                  onCheckedChange={(checked) =>
                    handleSelectAll(checked as boolean)
                  }
                  className="cursor-pointer"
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
            {filteredOperators.map((operator) => (
              <TableRow key={operator.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedOperators.has(operator.id)}
                    onCheckedChange={() => handleSelectOperator(operator.id)}
                    className="cursor-pointer"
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
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                    onClick={() => handleViewOperator(operator)}
                  >
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  {operator.status === "Pending" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-primaryColor hover:bg-primaryColor/90 text-white cursor-pointer"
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

      {/* Operator Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-[600px] sm:w-[700px] gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-2xl font-bold">
              Operator Details
            </SheetTitle>
            <SheetDescription>
              {selectedOperator &&
                `${selectedOperator.name} (${selectedOperator.id})`}
            </SheetDescription>
          </SheetHeader>

          {selectedOperator && (
            <ScrollArea className="h-[calc(100vh-100px)]">
              <div className="space-y-6 px-5 pb-5">
                {/* Operator Overview */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">
                      {selectedOperator.name}
                    </h3>
                    <p className="text-gray-500">
                      {selectedOperator.companyName}
                    </p>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Contact Information</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-bold text-lg">
                        {selectedOperator.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-bold text-lg">
                        {selectedOperator.phone}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-bold text-lg">
                        {selectedOperator.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Additional Details</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Languages</p>
                      <p className="font-bold text-lg">
                        {selectedOperator.languages}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Timezone</p>
                      <p className="font-bold text-lg">
                        {selectedOperator.timezone}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Aircraft Listed</p>
                      <p className="font-bold text-lg">
                        {selectedOperator.aircraftListed} aircraft
                      </p>
                    </div>
                  </div>
                </div>

                {/* Documents */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Documents</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Certificate</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Insurance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Safety Audit</span>
                    </div>
                  </div>
                </div>

                {/* Admin Notes */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Admin Notes</h3>
                  <textarea
                    placeholder="Add notes about this operator..."
                    className="w-full min-h-[100px] p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button className="flex-1 gap-2">Update Status</Button>
                  <Button variant="outline" className="flex-1 gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Message Operator
                  </Button>
                </div>
              </div>
            </ScrollArea>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
