import { useState } from "react";
import {
  Search,
  Calendar,
  Play,
  Clock,
  CheckCircle,
  Eye,
  Edit,
  Trash2,
  Download,
  Plus,
  Users,
} from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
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

// Mock data
const flights = [
  {
    id: "FLT-98087",
    departure: "BOS",
    departureName: "Boston Logan International",
    arrival: "DCA",
    arrivalName: "Ronald Reagan Washington National",
    date: "May 24, 2025",
    time: "9:15 AM",
    aircraft: "Citation Sovereign",
    passengers: 3,
    status: "Canceled",
  },
  {
    id: "FLT-98299",
    departure: "DFW",
    departureName: "Dallas/Fort Worth International",
    arrival: "ASE",
    arrivalName: "Aspen/Pitkin County Airport",
    date: "May 25, 2025",
    time: "11:00 AM",
    aircraft: "Citation XLS+",
    passengers: 4,
    status: "Completed",
  },
  {
    id: "FLT-98512",
    departure: "MIA",
    departureName: "Miami International",
    arrival: "TEB",
    arrivalName: "Teterboro Airport",
    date: "May 27, 2025",
    time: "2:00 PM",
    aircraft: "Bombardier Global 6000",
    passengers: 6,
    status: "In Progress",
  },
  {
    id: "FLT-98210",
    departure: "JFK",
    departureName: "John F. Kennedy International",
    arrival: "LAX",
    arrivalName: "Los Angeles International",
    date: "May 28, 2025",
    time: "10:00 AM",
    aircraft: "Gulfstream G650",
    passengers: 8,
    status: "Scheduled",
  },
  {
    id: "FLT-98156",
    departure: "SFO",
    departureName: "San Francisco International",
    arrival: "LAS",
    arrivalName: "Las Vegas McCarran International",
    date: "May 30, 2025",
    time: "3:30 PM",
    aircraft: "Phenom 300",
    passengers: 2,
    status: "Scheduled",
  },
];

export default function FlightManagement() {
  const [selectedFlights, setSelectedFlights] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [aircraftFilter, setAircraftFilter] = useState("All Aircraft");
  const [timeSort, setTimeSort] = useState("Ascending");

  const handleSelectAll = (e: any) => {
    if (e.target.checked) {
      setSelectedFlights(new Set(flights.map((f) => f.id)));
    } else {
      setSelectedFlights(new Set());
    }
  };

  const handleSelectFlight = (id: any) => {
    const newSelected = new Set(selectedFlights);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedFlights(newSelected);
  };

  const isAnySelected = selectedFlights.size > 0;

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Flight Management</h1>
          <p className="text-muted-foreground">
            View and manage all scheduled, active, and completed flights
          </p>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            disabled={!isAnySelected}
            variant="outline"
            className="cursor-pointer"
          >
            <Download className="w-4 h-4 mr-1" /> Export to CSV / PDF
          </Button>
          <Button className="cursor-pointer bg-primaryColor hover:bg-primaryColor/90">
            <Plus className="w-4 h-4 mr-1" /> Add New Flight
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Search className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Flights</p>
            <p className="text-2xl font-bold">5</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
            <Play className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <p className="text-2xl font-bold">1</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Scheduled</p>
            <p className="text-2xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <p className="text-2xl font-bold">1</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search flights, routes, or airports"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Date Range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Scheduled">Scheduled</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Canceled">Canceled</SelectItem>
            </SelectContent>
          </Select>
          <Select value={aircraftFilter} onValueChange={setAircraftFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Aircraft" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Aircraft">All Aircraft</SelectItem>
              <SelectItem value="Citation Sovereign">
                Citation Sovereign
              </SelectItem>
              <SelectItem value="Citation XLS+">Citation XLS+</SelectItem>
              <SelectItem value="Bombardier Global 6000">
                Bombardier Global 6000
              </SelectItem>
              <SelectItem value="Gulfstream G650">Gulfstream G650</SelectItem>
              <SelectItem value="Phenom 300">Phenom 300</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeSort} onValueChange={setTimeSort}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Date & Time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Ascending">Ascending</SelectItem>
              <SelectItem value="Descending">Descending</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="px-3 py-1">
            {/* <reset className="w-4 h-4 mr-1" /> */}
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
                    selectedFlights.size === flights.length &&
                    flights.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Flight ID</TableHead>
              <TableHead>Departure Location</TableHead>
              <TableHead>Arrival Location</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Aircraft Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {flights.map((flight) => (
              <TableRow key={flight.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedFlights.has(flight.id)}
                    onCheckedChange={() => handleSelectFlight(flight.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{flight.id}</TableCell>
                <TableCell>
                  <div>{flight.departure}</div>
                  <div className="text-sm text-gray-500">
                    {flight.departureName}
                  </div>
                </TableCell>
                <TableCell>
                  <div>{flight.arrival}</div>
                  <div className="text-sm text-gray-500">
                    {flight.arrivalName}
                  </div>
                </TableCell>
                <TableCell>
                  <div>{flight.date}</div>
                  <div className="text-sm text-gray-500">{flight.time}</div>
                </TableCell>
                <TableCell>
                  <div>{flight.aircraft}</div>
                  <div className="text-sm text-gray-500">
                    <Users className="w-3 h-3 inline mr-1" />{" "}
                    {flight.passengers} passenger
                    {flight.passengers !== 1 ? "s" : ""}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={flight.status} />
                </TableCell>
                <TableCell className="flex gap-1">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Edit className="w-4 h-4" /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={8} className="text-sm text-gray-500">
                Showing 5 of 5 flights
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  );
}
