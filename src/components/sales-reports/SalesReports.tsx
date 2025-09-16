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
import BarChartComponent from "./BarChart";
import LineChartComponent from "./LineChart";
import PieChartComponent from "./PieChart";
import AreaChartComponent from "./AreaChart";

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

const aircraftTypeData = [
  { name: "Heavy Jets", value: 58450, percentage: 45.5 },
  { name: "Midsize Jets", value: 32112, percentage: 25 },
  { name: "Light Jets", value: 25690, percentage: 20 },
  { name: "Turboprops", value: 12198, percentage: 9.5 },
];

const COLORS = ["#1e3a8a", "#3b82f6", "#60a5fa", "#93c5fd"];

export default function SalesReports() {
  const [dateRange, setDateRange] = useState("Tue Apr 01 2025");
  const [endDate, setEndDate] = useState("Wed Apr 30 2025");
  const [timeFrame, setTimeFrame] = useState("Monthly");
  const [chartType, setChartType] = useState("Line Chart");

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
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>Revenue Trend</CardTitle>
                <p className="text-sm text-gray-500">
                  Monthly revenue for 2025
                </p>
              </div>
              <Select value={chartType} onValueChange={setChartType}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Line Chart">Line Chart</SelectItem>
                  <SelectItem value="Bar Chart">Bar Chart</SelectItem>
                  <SelectItem value="Area Chart">Area Chart</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-96">
              {chartType === "Line Chart" ? (
                <LineChartComponent />
              ) : chartType === "Bar Chart" ? (
                <BarChartComponent />
              ) : chartType === "Area Chart" ? (
                <AreaChartComponent />
              ) : (
                <LineChartComponent />
              )}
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
            <div className="h-64">
              <PieChartComponent />
            </div>
            <div className="mt-4 space-y-2">
              {aircraftTypeData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></div>
                  <span className="text-sm">{item.name}</span>
                  <span className="text-sm ml-auto">
                    ${item.value.toLocaleString()} ({item.percentage}%)
                  </span>
                </div>
              ))}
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
