import {
  AlertTriangle,
  Calendar,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Mail,
  Plus,
  Search,
  Send,
  DollarSign,
  User,
} from "lucide-react";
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
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { StatusBadge } from "./StatusBadge";
import { ScrollArea } from "../../components/ui/scroll-area";
import type { CheckedState } from "@radix-ui/react-checkbox";
import { Label } from "../ui/label";

// Define types
interface Invoice {
  id: string;
  customerName: string;
  customerEmail: string;
  bookingId: string;
  amount: number;
  dateIssued: string;
  dueDate: string;
  paymentStatus: "Paid" | "Pending" | "Overdue";
}

const invoices: Invoice[] = [
  {
    id: "INV-1005",
    customerName: "David Park",
    customerEmail: "david@email.com",
    bookingId: "BK-23022",
    amount: 18750,
    dateIssued: "May 22, 2025",
    dueDate: "June 5, 2025",
    paymentStatus: "Paid",
  },
  {
    id: "INV-1004",
    customerName: "Sophie Grant",
    customerEmail: "sophie@email.com",
    bookingId: "BK-23020",
    amount: 22500,
    dateIssued: "May 20, 2025",
    dueDate: "June 3, 2025",
    paymentStatus: "Pending",
  },
  {
    id: "INV-1003",
    customerName: "James Carter",
    customerEmail: "james@email.com",
    bookingId: "BK-23018",
    amount: 9950,
    dateIssued: "May 18, 2025",
    dueDate: "May 25, 2025",
    paymentStatus: "Overdue",
  },
  {
    id: "INV-1002",
    customerName: "Michael Hartley",
    customerEmail: "michael@email.com",
    bookingId: "BK-23014",
    amount: 15000,
    dateIssued: "May 13, 2025",
    dueDate: "May 27, 2025",
    paymentStatus: "Pending",
  },
  {
    id: "INV-1001",
    customerName: "Carla Rivera",
    customerEmail: "carla@email.com",
    bookingId: "BK-23012",
    amount: 12750,
    dateIssued: "May 10, 2025",
    dueDate: "May 24, 2025",
    paymentStatus: "Paid",
  },
];

export default function InvoiceManagement() {
  const [selectedInvoices, setSelectedInvoices] = useState<Set<string>>(
    new Set()
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [dateRange, setDateRange] = useState("");
  const [issuedDate, setIssuedDate] = useState("Date Issued");
  const [sortOrder, setSortOrder] = useState("Descending");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const handleSelectAll = (checked: CheckedState) => {
    if (checked) {
      setSelectedInvoices(new Set(invoices.map((i: any) => i.id)));
    } else {
      setSelectedInvoices(new Set());
    }
  };

  const handleSelectInvoice = (id: string) => {
    const newSelected = new Set(selectedInvoices);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedInvoices(newSelected);
  };

  const isAnySelected = selectedInvoices.size > 0;

  // Filter and sort invoices
  const getFilteredAndSortedInvoices = () => {
    let filtered = invoices;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (invoice) =>
          invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          invoice.customerName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          invoice.customerEmail
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          invoice.bookingId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "All Status") {
      filtered = filtered.filter(
        (invoice) => invoice.paymentStatus === statusFilter
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sortOrder === "Ascending") {
        return (
          new Date(a.dateIssued).getTime() - new Date(b.dateIssued).getTime()
        );
      } else {
        return (
          new Date(b.dateIssued).getTime() - new Date(a.dateIssued).getTime()
        );
      }
    });

    return filtered;
  };

  const filteredInvoices = getFilteredAndSortedInvoices();

  const handleSendInvoice = (id: string) => {
    console.log(`Sending invoice with ID: ${id}`);
  };

  const handleSendReminder = (id: string) => {
    console.log(`Sending reminder with ID: ${id}`);
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsSheetOpen(true);
  };

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Invoice Management</h1>
          <p className="text-muted-foreground">
            Track and manage all customer invoices and payments
          </p>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            variant="outline"
            disabled={!isAnySelected}
            className="cursor-pointer bg-white h-9 text-black hover:bg-accent hover:border hover:border-black"
          >
            <Download className="w-4 h-4 mr-1" /> Export CSV
          </Button>
          <Button
            variant="outline"
            disabled={!isAnySelected}
            className="cursor-pointer bg-white h-9 text-black hover:bg-accent hover:border hover:border-black"
          >
            <Download className="w-4 h-4 mr-1" /> Export PDF
          </Button>
          <Button className="cursor-pointer bg-primaryColor hover:bg-primaryColor/90">
            <Plus className="w-4 h-4 mr-1" /> Create New Invoice
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Download className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Invoices</p>
            <p className="text-2xl font-bold">5</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Paid</p>
            <p className="text-2xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <p className="text-2xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Overdue</p>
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
              placeholder="Search invoices, customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Status">All Status</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Date Range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            />
          </div>
          <Select value={issuedDate} onValueChange={setIssuedDate}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Date Issued" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Date Issued">Date Issued</SelectItem>
              <SelectItem value="Due Date">Due Date</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Descending" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Descending">Descending</SelectItem>
              <SelectItem value="Ascending">Ascending</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1 cursor-pointer"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("All Status");
              setDateRange("");
              setIssuedDate("Date Issued");
              setSortOrder("Descending");
            }}
          >
            {/* <Reset className="w-4 h-4 mr-1" /> */}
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
                    selectedInvoices.size === filteredInvoices.length &&
                    filteredInvoices.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Customer Name</TableHead>
              <TableHead>Booking ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Date Issued</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedInvoices.has(invoice.id)}
                    onCheckedChange={() => handleSelectInvoice(invoice.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>
                  <div>{invoice.customerName}</div>
                  <div className="text-sm text-gray-500">
                    {invoice.customerEmail}
                  </div>
                </TableCell>
                <TableCell>{invoice.bookingId}</TableCell>
                <TableCell className="font-semibold">
                  ${invoice.amount.toLocaleString()}
                </TableCell>
                <TableCell>{invoice.dateIssued}</TableCell>
                <TableCell>{invoice.dueDate}</TableCell>
                <TableCell>
                  <StatusBadge status={invoice.paymentStatus} />
                </TableCell>
                <TableCell className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer bg-white hover:bg-accent hover:border hover:border-black"
                    onClick={() => handleViewInvoice(invoice)}
                  >
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  {invoice.paymentStatus === "Pending" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-primaryColor hover:bg-primaryColor/90 text-white cursor-pointer"
                      onClick={() => handleSendInvoice(invoice.id)}
                    >
                      <Send className="w-4 h-4" /> Send
                    </Button>
                  )}
                  {invoice.paymentStatus === "Overdue" && (
                    <Button
                      size="sm"
                      className="gap-1 bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                      onClick={() => handleSendReminder(invoice.id)}
                    >
                      <Mail className="w-4 h-4" /> Reminder
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={9} className="text-sm text-gray-500">
                Showing {filteredInvoices.length} of {invoices.length} invoices
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {/* Invoice Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-[600px] sm:w-[700px] gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-2xl font-bold">
              Invoice Details
            </SheetTitle>
            <SheetDescription>
              {selectedInvoice &&
                `${selectedInvoice.id} - ${selectedInvoice.paymentStatus}`}
            </SheetDescription>
          </SheetHeader>

          {selectedInvoice && (
            <ScrollArea className="h-[calc(100vh-100px)]">
              <div className="space-y-6 px-5 pb-5">
                {/* Invoice Summary Card */}
                <div className="bg-primaryColor text-white p-6 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-bold">
                        {selectedInvoice.id}
                      </h2>
                      <p className="text-blue-100 mt-1">
                        Invoice for {selectedInvoice.customerName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        ${selectedInvoice.amount.toLocaleString()}
                      </p>
                      <div className="mt-2">
                        <span className="px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                          {selectedInvoice.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-gray-500" />
                    <h3 className="text-lg font-semibold">
                      Customer Information
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Customer Name
                      </Label>
                      <p className="text-sm font-medium">
                        {selectedInvoice.customerName}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Email
                      </Label>
                      <p className="text-sm font-medium">
                        {selectedInvoice.customerEmail}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Booking ID
                      </Label>
                      <p className="text-sm font-medium">
                        {selectedInvoice.bookingId}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Payment Method
                      </Label>
                      <p className="text-sm font-medium">Bank Transfer</p>
                    </div>
                  </div>
                </div>

                {/* Invoice Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-gray-500" />
                    <h3 className="text-lg font-semibold">Invoice Details</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Date Issued
                      </Label>
                      <p className="text-sm font-medium">
                        {selectedInvoice.dateIssued}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Due Date
                      </Label>
                      <p className="text-sm font-medium">
                        {selectedInvoice.dueDate}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Amount
                      </Label>
                      <p className="text-sm font-bold text-green-600">
                        ${selectedInvoice.amount.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-500">
                        Status
                      </Label>
                      <div className="mt-1">
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          {selectedInvoice.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Notes</h3>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-700">
                      Corporate account - net 30 terms
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Button className="bg-primaryColor hover:bg-primaryColor/90 text-white">
                    <Eye className="w-4 h-4 mr-2" />
                    View Full Invoice
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline">
                    <Send className="w-4 h-4 mr-2" />
                    Send Invoice
                  </Button>
                  <Button variant="outline">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Reminder
                  </Button>
                  <Button className="bg-primaryColor hover:bg-primaryColor/90 text-white col-span-2">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Issue Refund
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
