import {
  Activity,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  FileText,
  Plane,
  Plus,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

export default function Overview() {
  // Stats data
  const stats = [
    {
      title: "Total Bookings (MTD)",
      value: "128",
      change: "+12.5%",
      period: "this month",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      changeColor: "text-green-600",
    },
    {
      title: "Total Revenue (MTD)",
      value: "$192,450",
      change: "+18.2%",
      period: "this month",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
      changeColor: "text-green-600",
    },
    {
      title: "Active Flights",
      value: "7",
      change: "+2",
      period: "currently in air",
      icon: Plane,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      changeColor: "text-green-600",
    },
    {
      title: "New Customers",
      value: "34",
      change: "+24.8%",
      period: "this month",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      changeColor: "text-green-600",
    },
  ];

  // Today's flights data
  const todaysFlights = [
    {
      route: "JFK → LAX",
      aircraft: "Gulfstream G650",
      time: "14:30",
      status: "On Time",
      statusColor: "bg-green-100 text-green-800",
    },
    {
      route: "MIA → LAS",
      aircraft: "Citation XLS+",
      time: "16:45",
      status: "Delayed",
      statusColor: "bg-red-100 text-red-800",
    },
    {
      route: "SFO → DEN",
      aircraft: "Phenom 300",
      time: "18:20",
      status: "On Time",
      statusColor: "bg-green-100 text-green-800",
    },
  ];

  // Recent activity data
  const recentActivity = [
    {
      message: "New booking request from Carla Rivera",
      time: "2 minutes ago",
      priority: "high",
    },
    {
      message: "Payment received for booking #RK-2024-156",
      time: "14 minutes ago",
      priority: "normal",
    },
    {
      message: "New customer registration: James Carter",
      time: "1 hour ago",
      priority: "normal",
    },
    {
      message: "Aircraft maintenance due for N125AB",
      time: "2 hours ago",
      priority: "high",
    },
  ];

  // Booking trends data
  const bookingTrends = [
    {
      route: "NYC → MIA",
      percentage: 26,
      status: "Confirmed",
      color: "bg-green-500",
    },
    {
      route: "LAX → LAS",
      percentage: 18,
      status: "Pending",
      color: "bg-yellow-500",
    },
    {
      route: "SFO → SEA",
      percentage: 15,
      status: "Confirmed",
      color: "bg-green-500",
    },
    {
      route: "DFW → DEN",
      percentage: 12,
      status: "Completed",
      color: "bg-blue-500",
    },
    {
      route: "BOS → DC",
      percentage: 8,
      status: "Confirmed",
      color: "bg-green-500",
    },
  ];

  // System status data
  const systemStatus = [
    {
      service: "API Status",
      status: "Online",
      color: "text-green-500",
      bg: "bg-green-500",
    },
    {
      service: "Database",
      status: "Connected",
      color: "text-green-500",
      bg: "bg-green-500",
    },
    {
      service: "Payment Gateway",
      status: "Maintenance",
      color: "text-yellow-500",
      bg: "bg-yellow-500",
    },
    {
      service: "Email Service",
      status: "Active",
      color: "text-green-500",
      bg: "bg-green-100",
    },
  ];

  // Revenue chart data (simplified bars)
  const revenueData = [65, 80, 75, 90, 85, 100, 95, 88, 92, 105];

  return (
    <div className="  min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button
            variant="outline"
            size="sm"
            className="text-gray-600 h-9 cursor-pointer"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button className="bg-primaryColor hover:bg-primaryColor h-9 cursor-pointer">
            <Plus className="h-4 w-4 mr-2" />
            New Booking
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border border-gray-200">
              <CardContent className="">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className={`p-3 rounded-lg`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <span className={`font-medium mr-1 ${stat.changeColor}`}>
                      {stat.change}
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </p>
                    <span className="text-sm text-gray-600">{stat.period}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button className="h-14 bg-primaryColor hover:bg-primaryColor text-white justify-center px-6">
            <Plus className="h-5 w-5 mr-3" />
            Create New Booking
          </Button>

          <Button className="h-14 border-[#2563EB] text-white hover:bg-[#2563EB] bg-[#2563EB] justify-center px-6">
            <Users className="h-5 w-5 mr-3" />
            View All Customers
          </Button>
          <Button className="h-14 bg-[#16A34A] hover:bg-[#16A34A] text-white justify-center px-6">
            <CreditCard className="h-5 w-5 mr-3" />
            Manage Payments
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue Growth Chart with Recharts */}
        <Card className="border border-gray-200 col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Revenue Growth
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Daily revenue performance this month
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-800"
              >
                <Eye className="h-4 w-4 mr-1" />
                View Details
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Recharts Bar Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={revenueData.map((value, index) => ({
                    day: index + 1,
                    revenue: value,
                  }))}
                  margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 10, fill: "#6B7280" }}
                    tickMargin={10}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 10, fill: "#6B7280" }}
                    tickCount={5}
                    domain={[0, 120]}
                    hide={true} // Hide Y-axis labels for cleaner look
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${value}`, "Revenue"]}
                    backgroundColor="#1B365D"
                    borderColor="#E5E7EB"
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid #E5E7EB",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Bar
                    dataKey="revenue"
                    fill="#1B365D" // Deep blue bar color
                    radius={[4, 4, 0, 0]} // Rounded tops only
                    barSize={70}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">
              Days of the month
            </p>
          </CardContent>
        </Card>

        {/* Today's Flights */}
        <Card className="border border-gray-200 col-span-1">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Today's Flights
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-black border border-gray-200"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaysFlights.map((flight, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2"
                >
                  <div>
                    <p className="font-medium text-gray-900">{flight.route}</p>
                    <p className="text-sm text-gray-600">{flight.aircraft}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{flight.time}</p>
                    <Badge className={`${flight.statusColor} text-xs`}>
                      {flight.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Booking Trends */}
        <Card className="border border-gray-200 col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Booking Trends
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Popular routes and booking status
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-800"
              >
                View All Routes
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookingTrends.map((trend, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      {trend.route}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">
                        {trend.percentage}%
                      </span>
                      <span className="text-xs text-gray-500">
                        {trend.status}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${trend.color}`}
                      style={{ width: `${trend.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border border-gray-200 col-span-1">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Recent Activity
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-800"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {activity.time}
                    </p>
                  </div>
                  <Badge
                    className={`text-xs ${
                      activity.priority === "high"
                        ? "bg-red-100 text-red-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {activity.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <span className="col-span-2"></span>
        <Card className="border border-gray-200 col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemStatus.map((system, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center pb-2"
                >
                  <span className="text-sm text-gray-700">
                    {system.service}
                  </span>
                  <Badge className={`text-xs ${system.color} bg-white`}>
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${system.bg} mr-1 inline-block`}
                    ></div>
                    <span className={`${system.color}`}>{system.status}</span>
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
