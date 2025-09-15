import { format, parse } from "date-fns";
import {
  CalendarIcon,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Plus,
  Search,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Calendar as ShadcnCalendar } from "../ui/calendar";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { StatusBadge } from "./StatusBadge";
import { Tabs, TabsTrigger, TabsList } from "../ui/tabs";
import { ScrollArea } from "../ui/scroll-area";

// Mock data
const bookings = [
  {
    id: "RQ1001",
    customer: "Michael Chen",
    email: "michael@email.com",
    route: "BOS → DCA",
    aircraft: "Citation Sovereign",
    date: "May 30, 2025",
    time: "8:15 AM",
    returnDate: null,
    status: "rejected",
  },
  {
    id: "RQ1002",
    customer: "Sarah Williams",
    email: "sarah@email.com",
    route: "DFW → LAS",
    aircraft: "Phenom 300",
    date: "May 28, 2025",
    time: "5:20 PM",
    returnDate: null,
    status: "approved",
  },
  {
    id: "RQ1003",
    customer: "Robert Clay",
    email: "robert@email.com",
    route: "JFK → LAX",
    aircraft: "Bombardier Global 6000",
    date: "May 27, 2025",
    time: "1:45 PM",
    returnDate: null,
    status: "pending",
  },
  {
    id: "RQ1004",
    customer: "Emily Rogers",
    email: "emily@email.com",
    route: "SFO → MIA",
    aircraft: "Citation XLS+",
    date: "May 25, 2025",
    time: "10:30 AM",
    returnDate: null,
    status: "rejected",
  },
  {
    id: "RQ1005",
    customer: "Johnathan Reeves",
    email: "johnathan@email.com",
    route: "LAX → JFK",
    aircraft: "Gulfstream G650",
    date: "May 22, 2025",
    time: "10:00 AM",
    returnDate: null,
    status: "approved",
  },
];

export default function FlightRequestsManagement() {
  const [selectedBookings, setSelectedBookings] = useState<Set<string>>(
    new Set()
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [dateRange, setDateRange] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [sortOrder, setSortOrder] = useState("Descending");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false); // 👈 NEW: Control popover open state
  const [activeTab, setActiveTab] = useState("all"); // 👈 NEW: Track active tab
  const [isSheetOpen, setIsSheetOpen] = useState(false); // 👈 NEW: Control sheet open state
  const [selectedBooking, setSelectedBooking] = useState<any>(null); // 👈 NEW: Store selected booking data

  // Helper to parse "Jan 1, 2024 - Jan 5, 2024" into [Date, Date]
  function parseRange(rangeStr: string): [Date, Date] | undefined {
    if (!rangeStr.includes(" - ")) return undefined;
    const [startStr, endStr] = rangeStr.split(" - ");
    const start = parse(startStr.trim(), "MMM d, yyyy", new Date());
    const end = parse(endStr.trim(), "MMM d, yyyy", new Date());
    return [start, end];
  }

  // Handle select all checkbox
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedBookings(new Set(bookings.map((b) => b.id)));
    } else {
      setSelectedBookings(new Set());
    }
  };

  // Handle individual row checkbox
  const handleSelectBooking = (id: string) => {
    const newSelected = new Set(selectedBookings);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedBookings(newSelected);
  };

  // Filter bookings based on active tab
  const getFilteredBookings = () => {
    let filtered = bookings;

    // Apply tab filter
    switch (activeTab) {
      case "pending":
        filtered = filtered.filter((booking) => booking.status === "pending");
        break;
      case "approved":
        filtered = filtered.filter((booking) => booking.status === "approved");
        break;
      case "rejected":
        filtered = filtered.filter((booking) => booking.status === "rejected");
        break;
      case "all":
      default:
        // Show all bookings
        break;
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (booking) =>
          booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "All Status") {
      filtered = filtered.filter((booking) => booking.status === statusFilter);
    }

    return filtered;
  };

  const filteredBookings = getFilteredBookings();

  // Determine if header checkbox is checked
  const isAllSelected =
    selectedBookings.size === filteredBookings.length &&
    filteredBookings.length > 0;

  const isAnySelected = selectedBookings.size > 0;

  // Handle opening sheet with booking details
  const handleViewBooking = (booking: any) => {
    setSelectedBooking(booking);
    setIsSheetOpen(true);
  };

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Flight Requests</h1>
          <p className="text-muted-foreground">Manage all flight requests</p>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <Button
            disabled={!isAnySelected}
            className="cursor-pointer bg-white h-9 text-black hover:bg-accent hover:border hover:border-black "
          >
            <Download className="w-4 h-4 mr-1" /> Export Data
          </Button>
          <Button className="h-9 cursor-pointer bg-primaryColor">
            <Plus className="w-4 h-4 mr-1" /> New Request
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
            <p className="text-sm font-medium text-gray-500">Total Bookings</p>
            <p className="text-2xl font-bold">{filteredBookings.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <p className="text-2xl font-bold">
              {filteredBookings.filter((b) => b.status === "pending").length}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <XCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Rejected</p>
            <p className="text-2xl font-bold">
              {filteredBookings.filter((b) => b.status === "rejected").length}
            </p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Approved</p>
            <p className="text-2xl font-bold">
              {filteredBookings.filter((b) => b.status === "approved").length}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          {/* Search by Booking ID */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by Booking ID"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 focus:ring-0 focus:outline-none"
            />
          </div>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          {/* Date Range Picker — Fixed: Stays Open After Selection */}
          <div className="flex items-center gap-2 relative">
            <CalendarIcon className="w-4 h-4 text-gray-400" />
            <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-48 justify-start text-left font-normal focus:ring-0 focus:outline-none"
                >
                  {dateRange ? (
                    <span>{dateRange}</span>
                  ) : (
                    <span className="text-gray-500">Date Range</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <ShadcnCalendar
                  mode="range"
                  selected={
                    dateRange
                      ? {
                          from: parseRange(dateRange)?.[0],
                          to: parseRange(dateRange)?.[1],
                        }
                      : undefined
                  }
                  onSelect={(dates) => {
                    if (dates && Array.isArray(dates)) {
                      const [start, end] = dates;
                      if (start && end) {
                        const formattedStart = format(start, "MMM d, yyyy");
                        const formattedEnd = format(end, "MMM d, yyyy");
                        setDateRange(`${formattedStart} - ${formattedEnd}`);
                      } else if (start) {
                        const formattedStart = format(start, "MMM d, yyyy");
                        setDateRange(formattedStart);
                      } else {
                        setDateRange("");
                      }
                    } else {
                      setDateRange("");
                    }
                    // 👇 Keep popover open until user clicks outside
                    // We don't close here — let user click away or use cancel button
                  }}
                  numberOfMonths={2}
                  className="rounded-md border"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Departure Date Select */}
          <Select value={departureDate} onValueChange={setDepartureDate}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Departure Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Today">Today</SelectItem>
              <SelectItem value="This Week">This Week</SelectItem>
              <SelectItem value="This Month">This Month</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort Order */}
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Descending" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Descending">Descending</SelectItem>
              <SelectItem value="Ascending">Ascending</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset Filters Button */}
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1 h-9 focus:ring-0 focus:outline-none"
          >
            Reset Filters
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-gray-200">
          <TabsTrigger value="all">All Requests</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>
      </Tabs>
      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-4">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={(checked) =>
                    handleSelectAll(checked as boolean)
                  }
                />
              </TableHead>
              <TableHead>Request ID</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedBookings.has(booking.id)}
                    onCheckedChange={() => handleSelectBooking(booking.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{booking.id}</TableCell>
                <TableCell>
                  <div>{booking.customer}</div>
                  <div className="text-sm text-gray-500">{booking.email}</div>
                </TableCell>
                <TableCell>
                  <div>{booking.route}</div>
                  <div className="text-sm text-gray-500">
                    {booking.aircraft}
                  </div>
                </TableCell>
                <TableCell>
                  <div>{booking.date}</div>
                  <div className="text-sm text-gray-500">{booking.time}</div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={booking.status} />
                </TableCell>

                <TableCell className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                    onClick={() => handleViewBooking(booking)}
                  >
                    <Eye className="w-4 h-4" /> View
                  </Button>

                  {booking.status === "pending" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-primaryColor hover:bg-primaryColor text-white cursor-pointer"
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
              <TableCell colSpan={9} className="text-sm text-gray-500">
                Showing {filteredBookings.length} of {bookings.length} bookings
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {/* Action Buttons */}

      {/* Flight Request Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-[600px] sm:w-[700px] gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-2xl font-bold">
              Flight Request Details
            </SheetTitle>
            <SheetDescription>
              {selectedBooking &&
                `#${selectedBooking.id} - ${
                  selectedBooking.status.charAt(0).toUpperCase() +
                  selectedBooking.status.slice(1)
                }`}
            </SheetDescription>
          </SheetHeader>

          {selectedBooking && (
            <ScrollArea className="h-[calc(100vh-100px)]">
              <div className=" space-y-6 px-5 pb-5">
                {/* Client Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Client Information</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Name
                      </label>
                      <p className="text-sm font-medium">
                        {selectedBooking.customer}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Email
                      </label>
                      <p className="text-sm font-medium">
                        {selectedBooking.email}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Phone
                      </label>
                      <p className="text-sm font-medium">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>

                {/* Flight Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Flight Details</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="flex justify-between">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          From
                        </label>
                        <p className="text-sm font-bold">
                          {selectedBooking.route.split(" → ")[0]}
                        </p>
                        <p className="text-xs text-gray-500">
                          Los Angeles Intl
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          To
                        </label>
                        <p className="text-sm font-bold">
                          {selectedBooking.route.split(" → ")[1]}
                        </p>
                        <p className="text-xs text-gray-500">
                          Las Vegas McCarran
                        </p>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Date & Time
                      </label>
                      <p className="text-sm font-medium">
                        {selectedBooking.date}, {selectedBooking.time}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Flight Type
                      </label>
                      <p className="text-sm font-medium">One-way</p>
                    </div>
                  </div>
                </div>

                {/* Request Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Request Details</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Passengers
                      </label>
                      <p className="text-sm font-medium">4</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Preferred Aircraft
                      </label>
                      <p className="text-sm font-medium">
                        {selectedBooking.aircraft}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Extras Requested
                      </label>
                      <div className="flex gap-2 mt-1">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          Catering
                        </span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          Wifi
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Quoted Price
                      </label>
                      <p className="text-sm font-bold">$12,500</p>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Notes</h3>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-700">
                      Flexible on departure time within 2 hours
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Assign Aircraft
                  </Button>
                  <Button variant="outline">Send Quote</Button>
                  <Button variant="outline">Message Client</Button>
                  <Button variant="outline">Download Details</Button>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    Approve Request
                  </Button>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    Reject Request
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
