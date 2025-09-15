import { useState } from "react";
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
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import {
  Download,
  TrendingUp,
  Users,
  Plane,
  BarChart2,
  Clock,
  Calendar,
} from "lucide-react";

// Define types
interface Customer {
  name: string;
  revenue: number;
  bookings: number;
  lastBooking: string;
}

interface Route {
  route: string;
  bookings: number;
  revenue: number;
}

interface Booking {
  id: string;
  customer: string;
  route: string;
  date: string;
  amount: number;
  status: "Completed" | "Pending";
}

const customers: Customer[] = [
  {
    name: "John Carter",
    revenue: 22000,
    bookings: 4,
    lastBooking: "Apr 25, 2025",
  },
  {
    name: "Sarah Munoz",
    revenue: 17500,
    bookings: 3,
    lastBooking: "Apr 22, 2025",
  },
  {
    name: "Allen Bradley",
    revenue: 15300,
    bookings: 2,
    lastBooking: "Apr 21, 2025",
  },
  {
    name: "Emily Rodriguez",
    revenue: 14800,
    bookings: 3,
    lastBooking: "Apr 20, 2025",
  },
  {
    name: "Michael Chen",
    revenue: 12500,
    bookings: 2,
    lastBooking: "Apr 20, 2025",
  },
];

const routes: Route[] = [
  { route: "New York (JFK) → Miami (MIA)", bookings: 12, revenue: 45600 },
  {
    route: "Los Angeles (LAX) → Las Vegas (LAS)",
    bookings: 10,
    revenue: 32800,
  },
  { route: "Chicago (ORD) → New York (JFK)", bookings: 8, revenue: 24400 },
  { route: "Miami (MIA) → Bahamas (NAS)", bookings: 7, revenue: 24200 },
  {
    route: "San Francisco (SFO) → Los Angeles (LAX)",
    bookings: 6,
    revenue: 18900,
  },
];

const bookings: Booking[] = [
  {
    id: "BK-3456",
    customer: "John Carter",
    route: "JFK → MIA",
    date: "Apr 25, 2025",
    amount: 5500,
    status: "Completed",
  },
  {
    id: "BK-3455",
    customer: "Sarah Munoz",
    route: "LAX → LAS",
    date: "Apr 24, 2025",
    amount: 4200,
    status: "Completed",
  },
  {
    id: "BK-3454",
    customer: "Michael Chen",
    route: "SFO → LAX",
    date: "Apr 23, 2025",
    amount: 6250,
    status: "Pending",
  },
  {
    id: "BK-3453",
    customer: "Emily Rodriguez",
    route: "ORD → JFK",
    date: "Apr 22, 2025",
    amount: 7800,
    status: "Completed",
  },
  {
    id: "BK-3452",
    customer: "Allen Bradley",
    route: "MIA → NAS",
    date: "Apr 22, 2025",
    amount: 8300,
    status: "Completed",
  },
];

export default function SalesReports() {
  const [dateRange, setDateRange] = useState("Tue Apr 01 2025");
  const [endDate, setEndDate] = useState("Wed Apr 30 2025");
  const [timeFrame, setTimeFrame] = useState("Monthly");

  return (
    <div className="space-y-6  min-h-screen">
      <div>
        <h1 className="text-3xl font-bold">Sales Reports</h1>
        <p className="text-muted-foreground">
          Track business performance and revenue metrics
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Date Range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <Select value={timeFrame} onValueChange={setTimeFrame}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Time Frame" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Daily">Daily</SelectItem>
              <SelectItem value="Weekly">Weekly</SelectItem>
              <SelectItem value="Monthly">Monthly</SelectItem>
              <SelectItem value="Quarterly">Quarterly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="px-3 py-1">
            Reset Filters
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1">
              <Download className="w-4 h-4" /> CSV
            </Button>
            <Button variant="outline" size="sm" className="gap-1">
              <Download className="w-4 h-4" /> Excel
            </Button>
            <Button variant="outline" size="sm" className="gap-1">
              <Download className="w-4 h-4" /> PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-green-600">+12.9%</span>
            </div>
            <p className="text-sm font-medium text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold">$128,450</p>
            <p className="text-xs text-gray-500">Last 30 Days</p>
          </CardContent>
        </Card>
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Plane className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-600">+6.3%</span>
            </div>
            <p className="text-sm font-medium text-gray-500">Total Bookings</p>
            <p className="text-2xl font-bold">78</p>
            <p className="text-xs text-gray-500">Completed: 66, Pending: 12</p>
          </CardContent>
        </Card>
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-green-600">+15.2%</span>
            </div>
            <p className="text-sm font-medium text-gray-500">New Customers</p>
            <p className="text-2xl font-bold">23</p>
            <p className="text-xs text-gray-500">Last 30 Days</p>
          </CardContent>
        </Card>
        <Card className="border hover:shadow-sm transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <BarChart2 className="w-5 h-5 text-yellow-600" />
              <span className="text-sm text-green-600">+5.2%</span>
            </div>
            <p className="text-sm font-medium text-gray-500">
              Avg. Booking Value
            </p>
            <p className="text-2xl font-bold">$1,647</p>
            <p className="text-xs text-gray-500">Last 30 Days</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Trend Chart */}
        <Card className="border">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <p className="text-sm text-gray-500">Monthly revenue for 2025</p>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center relative">
              <svg viewBox="0 0 400 100" className="w-full h-full">
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  points="0,80 80,70 160,60 240,30 320,90 400,90"
                />
                <polygon
                  fill="url(#grad)"
                  points="0,80 80,70 160,60 240,30 320,90 400,90 400,100 0,100"
                />
                <circle cx="0" cy="80" r="3" fill="#3b82f6" />
                <circle cx="80" cy="70" r="3" fill="#3b82f6" />
                <circle cx="160" cy="60" r="3" fill="#3b82f6" />
                <circle cx="240" cy="30" r="3" fill="#3b82f6" />
                <circle cx="320" cy="90" r="3" fill="#3b82f6" />
                <circle cx="400" cy="90" r="3" fill="#3b82f6" />
              </svg>
              <div className="absolute bottom-2 left-0 right-0 flex justify-between text-xs text-gray-500">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
              </div>
            </div>
            <div className="mt-2 text-center text-sm text-gray-500">
              Monthly Revenue (2025)
            </div>
          </CardContent>
        </Card>

        {/* Revenue by Aircraft Type */}
        <Card className="border">
          <CardHeader>
            <CardTitle>Revenue by Aircraft Type</CardTitle>
            <p className="text-sm text-gray-500">Distribution across fleet</p>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center relative">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <path
                  d="M100,100 L100,50 A50,50 0 0,1 150,100 Z"
                  fill="#3b82f6"
                />
                <path
                  d="M100,100 L150,100 A50,50 0 0,1 100,150 Z"
                  fill="#10b981"
                />
                <path
                  d="M100,100 L100,150 A50,50 0 0,1 50,100 Z"
                  fill="#f59e0b"
                />
                <path
                  d="M100,100 L50,100 A50,50 0 0,1 100,50 Z"
                  fill="#ef4444"
                />
              </svg>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Heavy Jets</span>
                <span className="text-sm ml-auto">$58,450 (45.6%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Midsize Jets</span>
                <span className="text-sm ml-auto">$32,112 (25%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Light Jets</span>
                <span className="text-sm ml-auto">$25,690 (20%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm">Turboprops</span>
                <span className="text-sm ml-auto">$12,198 (9.5%)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Customers & Routes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Top Customers */}
        <Card className="border">
          <CardHeader>
            <CardTitle>Top Customers</CardTitle>
            <p className="text-sm text-gray-500">By revenue</p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Last Booking</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.name}>
                    <TableCell>{customer.name}</TableCell>
                    <TableCell>${customer.revenue.toLocaleString()}</TableCell>
                    <TableCell>{customer.bookings}</TableCell>
                    <TableCell>{customer.lastBooking}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="text-right mt-2">
              <Button variant="link" size="sm">
                View All
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Top Routes */}
        <Card className="border">
          <CardHeader>
            <CardTitle>Top Routes</CardTitle>
            <p className="text-sm text-gray-500">By number of bookings</p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((route) => (
                  <TableRow key={route.route}>
                    <TableCell>{route.route}</TableCell>
                    <TableCell>{route.bookings}</TableCell>
                    <TableCell>${route.revenue.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="text-right mt-2">
              <Button variant="link" size="sm">
                View All
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card className="border">
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <p className="text-sm text-gray-500">Last 5 bookings</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>{booking.id}</TableCell>
                  <TableCell>{booking.customer}</TableCell>
                  <TableCell>{booking.route}</TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>${booking.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        booking.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }
                    >
                      {booking.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="text-right mt-2">
            <Button variant="link" size="sm">
              View All Bookings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Summary */}
      <Card className="border">
        <CardHeader>
          <CardTitle>Report Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 mb-2">
            This report covers the period from 4/1/2025 to 4/30/2025.
          </p>
          <div className="space-y-1 text-sm">
            <p>
              <strong>Key Insights:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Total revenue increased by{" "}
                <span className="font-semibold text-green-600">+12.5%</span>{" "}
                compared to the previous period.
              </li>
              <li>
                The number of bookings grew by{" "}
                <span className="font-semibold text-green-600">+6.3%</span>.
              </li>
              <li>
                Heavy Jets continue to be the most profitable aircraft type,
                accounting for 45.6% of total revenue.
              </li>
              <li>
                The New York to Miami route remains the most popular, with 12
                bookings in this period.
              </li>
            </ul>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Report generated on 6/21/2025 at 5:01:23 PM
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
