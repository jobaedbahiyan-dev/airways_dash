import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckSquare,
  FileText,
  LayoutDashboard,
  Plane,
  PlaneTakeoff,
  Send,
  Settings,
  UserCog,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

const sidebarItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    route: "/overview",
    active: true
  },
  {
    id: 'bookings',
    label: 'Bookings',
    icon: Calendar,
    route: "/bookings",
    active: false
  },
  {
    id: 'flights',
    label: 'Flights',
    icon: Plane,
    route: "/flights",
    active: false
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: Users,
    route: "/customers",
    active: false
  },
  {
    id: 'clients',
    label: 'Clients',
    icon: Users, // Added missing icon
    route: "/clients",
    active: false
  },
  {
    id: 'invoices',
    label: 'Invoices',
    icon: FileText,
    route: "/invoice",
    active: false
  },
  {
    id: 'flight-requests',
    label: 'Flight Requests',
    icon: Send,
    route: "/flight-requests",
    active: false
  },
  {
    id: 'aircraft',
    label: 'Aircraft',
    icon: PlaneTakeoff,
    route: "/aircraft",
    active: false
  },
  {
    id: 'fleet',
    label: 'Fleet',
    icon: Building2,
    route: "/fleet",
    active: false
  },
  {
    id: 'operators',
    label: 'Operators',
    icon: UserCog,
    route: "/operators",
    active: false
  },
  {
    id: 'tasks',
    label: 'Tasks',
    icon: CheckSquare,
    route: "/task",
    active: false
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    route: "/report",
    active: false
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    route: "/notifications", // Fixed typo
    active: false
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    route: "/settings",
    active: false
  }
];

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('dashboard');
  const navigate = useNavigate();

  const handleItemClick = (itemId, itemRoute) => {
    setActiveItem(itemId);
    navigate(itemRoute);
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Navigation Items */}
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => handleItemClick(item.id, item.route)}
                className={`w-full justify-start h-11 px-3 text-base font-normal  transition-colors duration-200 ${isActive
                  ? 'bg-primaryColor text-white hover:bg-primaryColor'
                  : 'text-gray-700 '
                  }`}
              >
                <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
                <span className="text-left truncate">{item.label}</span>
              </Button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}