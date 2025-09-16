import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckSquare,
  FileText,
  LayoutDashboard,
  LogOut,
  Plane,
  PlaneTakeoff,
  Send,
  Settings,
  UserCog,
  Users,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const sidebarItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    route: "/overview",
  },
  {
    id: "bookings",
    label: "Bookings",
    icon: Calendar,
    route: "/bookings",
  },
  {
    id: "flights",
    label: "Flights",
    icon: Plane,
    route: "/flights",
  },
  {
    id: "customers",
    label: "Customers",
    icon: Users,
    route: "/customers",
  },
  {
    id: "clients",
    label: "Clients",
    icon: Users,
    route: "/clients",
  },
  {
    id: "invoices",
    label: "Invoices",
    icon: FileText,
    route: "/invoice",
  },
  {
    id: "flight-requests",
    label: "Flight Requests",
    icon: Send,
    route: "/flight-requests",
  },
  {
    id: "aircraft",
    label: "Aircraft",
    icon: PlaneTakeoff,
    route: "/aircraft",
  },
  {
    id: "fleet",
    label: "Fleet",
    icon: Building2,
    route: "/fleet",
  },
  {
    id: "operators",
    label: "Operators",
    icon: UserCog,
    route: "/operators",
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: CheckSquare,
    route: "/task",
  },
  {
    id: "reports",
    label: "Reports",
    icon: BarChart3,
    route: "/report",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    route: "/notifications",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    route: "/settings",
  },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleItemClick = (itemRoute: string) => {
    navigate(itemRoute);
  };

  return (
    <div className="w-64 h-calc(100vh - 40px) bg-white border-r border-gray-200 flex flex-col">
      {/* Header Section */}

      {/* Navigation Items */}
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.route;

            return (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => handleItemClick(item.route)}
                className={`w-full justify-start h-11 px-3 text-base font-normal transition-colors duration-200 ${
                  isActive
                    ? "bg-primaryColor/90 text-white hover:bg-primaryColor rounded-md"
                    : "text-gray-700 hover:bg-gray-100 rounded-md"
                }`}
              >
                <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
                <span className="text-left truncate">{item.label}</span>
              </Button>
            );
          })}
        </nav>
      </div>
      <div className="p-2 border-t border-gray-200 ">
        <Button
          variant="ghost"
          className="w-full justify-start h-11 px-3 text-base font-normal transition-colors duration-200"
        >
          <LogOut className="h-4 w-4 mr-3 flex-shrink-0" />
          <span className="text-left truncate">Logout</span>
        </Button>
      </div>
    </div>
  );
}
