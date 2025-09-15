import { useState } from "react";
import {
  Search,
  Plus,
  Download,
  Eye,
  CheckCircle,
  Clock,
  Plane,
  MapPin,
  Users,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { ScrollArea } from "../ui/scroll-area";

// Mock data for aircraft
const aircraft = [
  {
    id: "CJ3-001",
    name: "Citation CJ3",
    type: "Light Jet",
    operator: "JetOps USA",
    region: "North America",
    seats: 6,
    status: "Approved",
    image: "/api/placeholder/80/60", // Placeholder for aircraft image
  },
  {
    id: "B429-001",
    name: "Bell 429",
    type: "Helicopter",
    operator: "Helifly",
    region: "South America",
    seats: 5,
    status: "Pending Approval",
    image: "/api/placeholder/80/60", // Placeholder for helicopter image
  },
  {
    id: "G650-001",
    name: "Gulfstream G650ER",
    type: "Heavy Jet",
    operator: "LuxJet Group",
    region: "Europe",
    seats: 14,
    status: "Approved",
    image: "/api/placeholder/80/60", // Placeholder for jet image
  },
];

const Fleet = () => {
  const [selectedAircraft, setSelectedAircraft] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [regionFilter, setRegionFilter] = useState("All Regions");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedAircraftData, setSelectedAircraftData] = useState<any>(null);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedAircraft(new Set(aircraft.map((a) => a.id)));
    } else {
      setSelectedAircraft(new Set());
    }
  };

  const handleSelectAircraft = (id: string) => {
    const newSelected = new Set(selectedAircraft);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedAircraft(newSelected);
  };

  const isAnySelected = selectedAircraft.size > 0;

  // Filter aircraft
  const getFilteredAircraft = () => {
    let filtered = aircraft;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (aircraft) =>
          aircraft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          aircraft.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          aircraft.operator.toLowerCase().includes(searchTerm.toLowerCase()) ||
          aircraft.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (typeFilter !== "All Types") {
      filtered = filtered.filter((aircraft) => aircraft.type === typeFilter);
    }

    // Apply status filter
    if (statusFilter !== "All Status") {
      filtered = filtered.filter(
        (aircraft) => aircraft.status === statusFilter
      );
    }

    // Apply region filter
    if (regionFilter !== "All Regions") {
      filtered = filtered.filter(
        (aircraft) => aircraft.region === regionFilter
      );
    }

    return filtered;
  };

  const filteredAircraft = getFilteredAircraft();

  const handleViewAircraft = (aircraft: any) => {
    setSelectedAircraftData(aircraft);
    setIsSheetOpen(true);
  };

  const getStatusColor = (status: string) => {
    if (status === "Approved") return "bg-green-100 text-green-800";
    if (status === "Pending Approval") return "bg-yellow-100 text-yellow-800";
    if (status === "Rejected") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6 min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fleet Management</h1>
          <p className="text-muted-foreground">
            Manage and monitor your aircraft fleet
          </p>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            disabled={!isAnySelected}
            variant="outline"
            className="cursor-pointer h-9"
          >
            <Download className="w-4 h-4 mr-1" /> Export to CSV / PDF
          </Button>
          <Button className="cursor-pointer bg-primaryColor hover:bg-primaryColor/90 h-9">
            <Plus className="w-4 h-4 mr-1" /> Add New Aircraft
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Plane className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Aircraft</p>
            <p className="text-2xl font-bold">{aircraft.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Approved</p>
            <p className="text-2xl font-bold">
              {aircraft.filter((a) => a.status === "Approved").length}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <p className="text-2xl font-bold">
              {aircraft.filter((a) => a.status === "Pending Approval").length}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Regions</p>
            <p className="text-2xl font-bold">
              {new Set(aircraft.map((a) => a.region)).size}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search aircraft, operators, or types"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Types">All Types</SelectItem>
              <SelectItem value="Light Jet">Light Jet</SelectItem>
              <SelectItem value="Helicopter">Helicopter</SelectItem>
              <SelectItem value="Heavy Jet">Heavy Jet</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Pending Approval">Pending Approval</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Select value={regionFilter} onValueChange={setRegionFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Regions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Regions">All Regions</SelectItem>
              <SelectItem value="North America">North America</SelectItem>
              <SelectItem value="South America">South America</SelectItem>
              <SelectItem value="Europe">Europe</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1"
            onClick={() => {
              setSearchTerm("");
              setTypeFilter("All Types");
              setStatusFilter("All Status");
              setRegionFilter("All Regions");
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
                    selectedAircraft.size === filteredAircraft.length &&
                    filteredAircraft.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Aircraft</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Operator</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Seats</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAircraft.map((aircraft) => (
              <TableRow key={aircraft.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedAircraft.has(aircraft.id)}
                    onCheckedChange={() => handleSelectAircraft(aircraft.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-12 bg-gray-100 rounded-md flex items-center justify-center">
                      <Plane className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <div className="font-medium">{aircraft.name}</div>
                      <div className="text-sm text-gray-500">{aircraft.id}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-medium">{aircraft.type}</TableCell>
                <TableCell>{aircraft.operator}</TableCell>
                <TableCell>{aircraft.region}</TableCell>
                <TableCell>{aircraft.seats}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(aircraft.status)}>
                    {aircraft.status}
                  </Badge>
                </TableCell>
                <TableCell className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1"
                    onClick={() => handleViewAircraft(aircraft)}
                  >
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  {aircraft.status === "Pending Approval" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-primaryColor hover:bg-primaryColor/90 text-white"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={8} className="text-sm text-gray-500">
                Showing {filteredAircraft.length} of {aircraft.length} aircraft
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {/* Aircraft Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-[600px] sm:w-[700px] gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-2xl font-bold">
              Aircraft Details
            </SheetTitle>
            <SheetDescription>
              {selectedAircraftData &&
                `${selectedAircraftData.name} - ${selectedAircraftData.id}`}
            </SheetDescription>
          </SheetHeader>

          {selectedAircraftData && (
            <ScrollArea className="h-[calc(100vh-100px)]">
              <div className="space-y-6 px-5 pb-5">
                {/* Aircraft Image & Basic Info */}
                <div className="space-y-4 p-4 border rounded-lg shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-18 bg-gray-100 rounded-md flex items-center justify-center">
                      <Plane className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">
                        {selectedAircraftData.name}
                      </h3>
                      <p className="text-gray-500">{selectedAircraftData.id}</p>
                      <Badge
                        className={getStatusColor(selectedAircraftData.status)}
                      >
                        {selectedAircraftData.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Aircraft Specifications */}
                <div className="space-y-4 p-4 border rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Plane className="w-5 h-5 text-gray-600" /> Specifications
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <p className="font-bold text-lg">
                        {selectedAircraftData.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Seats</p>
                      <p className="font-bold text-lg">
                        {selectedAircraftData.seats}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Operator</p>
                      <p className="font-bold text-lg">
                        {selectedAircraftData.operator}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Region</p>
                      <p className="font-bold text-lg">
                        {selectedAircraftData.region}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Performance Details */}
                <div className="space-y-4 p-4 border rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold">Performance Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Max Speed</p>
                      <p className="font-bold text-lg">500 mph</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Range</p>
                      <p className="font-bold text-lg">2,000 nm</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Fuel Capacity</p>
                      <p className="font-bold text-lg">5,000 lbs</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Service Ceiling</p>
                      <p className="font-bold text-lg">45,000 ft</p>
                    </div>
                  </div>
                </div>

                {/* Maintenance Status */}
                <div className="space-y-4 p-4 border rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold">Maintenance Status</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Last Inspection</p>
                      <p className="font-bold text-lg">Dec 15, 2024</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        Next Inspection Due
                      </p>
                      <p className="font-bold text-lg">Mar 15, 2025</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Flight Hours</p>
                      <p className="font-bold text-lg">1,250 hours</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-start gap-3 pt-4">
                  <Button className="gap-2">
                    <Eye className="w-4 h-4" />
                    View Maintenance Log
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    Download Specs
                  </Button>
                  {selectedAircraftData.status === "Pending Approval" && (
                    <Button className="gap-2 bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="w-4 h-4" />
                      Approve Aircraft
                    </Button>
                  )}
                </div>
              </div>
            </ScrollArea>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default Fleet;
