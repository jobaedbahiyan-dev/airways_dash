import { Download, Plus, RefreshCw, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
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
import { StatusBadge } from "./StatusBadge";
import { ScrollArea } from "../../components/ui/scroll-area";
import type { CheckedState } from "@radix-ui/react-checkbox";

// Define types
interface Customer {
  id: string;
  name: string;
  email: string;
  totalFlights: number;
  accountType: "Individual" | "Corporate" | "Jet Card Member";
  status: "Active" | "VIP" | "Suspended";
}

const customers: Customer[] = [
  {
    id: "CL1001",
    name: "James Carter",
    email: "james@email.com",
    totalFlights: 4,
    accountType: "Individual",
    status: "Active",
  },
  {
    id: "CL1002",
    name: "Carla Rivera",
    email: "carla@email.com",
    totalFlights: 12,
    accountType: "Corporate",
    status: "VIP",
  },
  {
    id: "CL1003",
    name: "Michael Hartley",
    email: "michael@email.com",
    totalFlights: 6,
    accountType: "Jet Card Member",
    status: "Suspended",
  },
];

export default function ClientsManagement() {
  const [selectedCustomers, setSelectedCustomers] = useState<Set<string>>(
    new Set()
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [accountTypeFilter, setAccountTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Name");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );

  const handleSelectAll = (checked: CheckedState) => {
    if (checked) {
      setSelectedCustomers(new Set(customers.map((c) => c.id)));
    } else {
      setSelectedCustomers(new Set());
    }
  };

  const handleSelectCustomer = (id: string) => {
    const newSelected = new Set(selectedCustomers);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedCustomers(newSelected);
  };

  const isAnySelected = selectedCustomers.size > 0;

  // Filter and sort customers
  const getFilteredAndSortedCustomers = () => {
    let filtered = customers;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (customer) =>
          customer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply account type filter
    if (accountTypeFilter !== "All") {
      filtered = filtered.filter(
        (customer) => customer.accountType === accountTypeFilter
      );
    }

    // Apply status filter
    if (statusFilter !== "All") {
      filtered = filtered.filter(
        (customer) => customer.status === statusFilter
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "Name":
          return a.name.localeCompare(b.name);
        case "Total Flights":
          return b.totalFlights - a.totalFlights;
        case "Account Type":
          return a.accountType.localeCompare(b.accountType);
        case "Status":
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredCustomers = getFilteredAndSortedCustomers();

  // Handle opening sheet with customer details
  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsSheetOpen(true);
  };

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Clients Management</h1>
          <p className="text-muted-foreground">
            Manage all members and their accounts
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            disabled={!isAnySelected}
            className="cursor-pointer bg-white h-9 text-black hover:bg-accent hover:border hover:border-black "
          >
            <Download className="w-4 h-4 mr-1" /> Export Data
          </Button>
          <Button className="h-9 cursor-pointer bg-primaryColor hover:bg-primaryColor/90">
            <Plus className="w-4 h-4 mr-1 " /> Add Client
          </Button>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Total Members</p>
          <p className="text-2xl font-bold">248</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Premium Members</p>
          <p className="text-2xl font-bold">86</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">Active This Month</p>
          <p className="text-2xl font-bold">124</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <p className="text-sm font-medium text-gray-500">New This Month</p>
          <p className="text-2xl font-bold">18</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select
            value={accountTypeFilter}
            onValueChange={setAccountTypeFilter}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Account Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Individual">Individual</SelectItem>
              <SelectItem value="Corporate">Corporate</SelectItem>
              <SelectItem value="Jet Card Member">Jet Card Member</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="VIP">VIP</SelectItem>
              <SelectItem value="Suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Name">Name</SelectItem>
              <SelectItem value="Total Flights">Total Flights</SelectItem>
              <SelectItem value="Account Type">Account Type</SelectItem>
              <SelectItem value="Status">Status</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1 cursor-pointer"
            onClick={() => {
              setSearchTerm("");
              setAccountTypeFilter("All");
              setStatusFilter("All");
              setSortBy("Name");
            }}
          >
            <RefreshCw className="w-4 h-4 mr-1" /> Reset Filters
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
                    selectedCustomers.size === filteredCustomers.length &&
                    filteredCustomers.length > 0
                  }
                  onCheckedChange={(checked) => handleSelectAll(checked)}
                />
              </TableHead>
              <TableHead>Client ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Account Type</TableHead>
              <TableHead>Total Flights</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedCustomers.has(customer.id)}
                    onCheckedChange={() => handleSelectCustomer(customer.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{customer.id}</TableCell>
                <TableCell>{customer.name}</TableCell>
                <TableCell>{customer.email}</TableCell>
                <TableCell>
                  <span className="inline-block px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                    {customer.accountType}
                  </span>
                </TableCell>
                <TableCell>{customer.totalFlights}</TableCell>
                <TableCell>
                  <StatusBadge status={customer.status} />
                </TableCell>
                <TableCell className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                    onClick={() => handleViewCustomer(customer)}
                  >
                    View
                  </Button>
                  {customer.status === "Suspended" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-primaryColor hover:bg-primaryColor/90 text-white"
                    >
                      Reactivate
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Client Profile Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-[600px] sm:w-[700px] gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-2xl font-bold">
              Client Profile
            </SheetTitle>
            <SheetDescription>
              {selectedCustomer &&
                `${selectedCustomer.id} - ${selectedCustomer.accountType}`}
            </SheetDescription>
          </SheetHeader>

          {selectedCustomer && (
            <ScrollArea className="h-[calc(100vh-100px)]">
              <div className="space-y-6 px-5 pb-5">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Basic Information</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Name
                      </label>
                      <p className="text-sm font-bold">
                        {selectedCustomer.name}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Email
                      </label>
                      <p className="text-sm font-medium">
                        {selectedCustomer.email}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Phone
                      </label>
                      <p className="text-sm font-medium">+1 (555) 123-4567</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Address
                      </label>
                      <p className="text-sm font-medium">
                        123 Park Avenue, New York, NY 10001
                      </p>
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Preferences</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Preferred Aircraft
                      </label>
                      <div className="flex gap-2 mt-1">
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          Light Jet
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          Midsize Jet
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Saved Routes
                      </label>
                      <div className="flex gap-2 mt-1">
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          NYC → MIA
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          LAX → LAS
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Booking History */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Booking History</h3>
                  <div className="space-y-3">
                    <div className="bg-gray-50 p-3 rounded-md flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold">NYC → MIA</p>
                        <p className="text-xs text-gray-500">Mar 15, 2025</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">$12,500</p>
                        <p className="text-xs text-green-600">Completed</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-md flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold">MIA → NYC</p>
                        <p className="text-xs text-gray-500">Mar 20, 2025</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">$13,000</p>
                        <p className="text-xs text-blue-600">Upcoming</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes & Special Requirements */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    Notes & Special Requirements
                  </h3>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-700">
                      Prefers morning flights, allergic to shellfish
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Edit Profile
                  </Button>
                  <Button variant="outline">Send Message</Button>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    Suspend Account
                  </Button>
                  <Button variant="outline">Reset Password</Button>
                </div>
              </div>
            </ScrollArea>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
