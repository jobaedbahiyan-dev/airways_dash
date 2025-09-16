import { format, parse } from "date-fns";
import {
  CalendarIcon,
  CheckCircle,
  Clock,
  Download,
  Eye,
  MoreVertical,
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
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { StatusBadge } from "./StatusBadge";

// Mock data
const bookings = [
  {
    id: "BKG-09237",
    customer: "Michael Chen",
    email: "michael@email.com",
    route: "BOS → DCA",
    aircraft: "Citation Sovereign",
    date: "May 30, 2025",
    time: "8:15 AM",
    returnDate: null,
    status: "Canceled",
    subStatus: "Failed",
    amount: "$18,200",
  },
  {
    id: "BKG-09236",
    customer: "Sarah Williams",
    email: "sarah@email.com",
    route: "DFW → LAS",
    aircraft: "Phenom 300",
    date: "May 28, 2025",
    time: "5:20 PM",
    returnDate: null,
    status: "Completed",
    subStatus: "Paid",
    amount: "$15,750",
  },
  {
    id: "BKG-09235",
    customer: "Robert Clay",
    email: "robert@email.com",
    route: "JFK → LAX",
    aircraft: "Bombardier Global 6000",
    date: "May 27, 2025",
    time: "1:45 PM",
    returnDate: null,
    status: "Pending",
    subStatus: "Pending",
    amount: "$52,000",
  },
  {
    id: "BKG-09234",
    customer: "Emily Rogers",
    email: "emily@email.com",
    route: "SFO → MIA",
    aircraft: "Citation XLS+",
    date: "May 25, 2025",
    time: "10:30 AM",
    returnDate: null,
    status: "Confirmed",
    subStatus: "Paid",
    amount: "$28,500",
  },
  {
    id: "BKG-09452",
    customer: "Johnathan Reeves",
    email: "johnathan@email.com",
    route: "LAX → JFK",
    aircraft: "Gulfstream G650",
    date: "May 22, 2025",
    time: "10:00 AM",
    returnDate: "May 25, 2025",
    status: "Confirmed",
    subStatus: "Paid",
    amount: "$45,000",
  },
];

export default function BookingManagement() {
  const [selectedBookings, setSelectedBookings] = useState<Set<string>>(
    new Set()
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [dateRange, setDateRange] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [sortOrder, setSortOrder] = useState("Descending");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false); // 👈 NEW: Control popover open state

  // Helper to parse "Jan 1, 2024 - Jan 5, 2024" into DateRange object
  function parseRange(rangeStr: string): { from: Date; to: Date } | undefined {
    if (!rangeStr.includes(" - ")) return undefined;
    const [startStr, endStr] = rangeStr.split(" - ");
    const start = parse(startStr.trim(), "MMM d, yyyy", new Date());
    const end = parse(endStr.trim(), "MMM d, yyyy", new Date());
    return { from: start, to: end };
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

  // Determine if header checkbox is indeterminate or checked
  const isAllSelected =
    selectedBookings.size === bookings.length && bookings.length > 0;
  const isIndeterminate =
    selectedBookings.size > 0 && selectedBookings.size < bookings.length;

  const isAnySelected = selectedBookings.size > 0;

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Booking Management</h1>
          <p className="text-muted-foreground">
            Manage all customer bookings and flight requests
          </p>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <Button
            variant="outline"
            disabled={!isAnySelected}
            className="cursor-pointer"
          >
            <CheckCircle className="w-4 h-4 mr-1" /> Approve Selected
          </Button>
          <Button
            variant="outline"
            disabled={!isAnySelected}
            className="cursor-pointer"
          >
            <Download className="w-4 h-4 mr-1" /> Export Selected
          </Button>
          <Button className="h-9 cursor-pointer bg-primaryColor">
            <Plus className="w-4 h-4 mr-1" /> New Booking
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
            <p className="text-2xl font-bold">5</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <p className="text-2xl font-bold">1</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <XCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Canceled</p>
            <p className="text-2xl font-bold">1</p>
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
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Confirmed">Confirmed</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Canceled">Canceled</SelectItem>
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
                  selected={dateRange ? parseRange(dateRange) : undefined}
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
                  indeterminate={isIndeterminate}
                />
              </TableHead>
              <TableHead>Booking ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Flight Route</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Return Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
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
                <TableCell>{booking.returnDate || "One-way"}</TableCell>
                <TableCell>
                  <StatusBadge
                    status={booking.status}
                    subStatus={booking.subStatus}
                  />
                </TableCell>
                <TableCell>{booking.amount}</TableCell>
                <TableCell className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                  {booking.status === "Pending" && (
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
                Showing {bookings.length} of {bookings.length} bookings
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {/* Action Buttons */}
    </div>
  );
}
