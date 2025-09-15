import {
  Calendar,
  CheckCircle,
  Clock,
  Edit,
  Eye,
  FileText,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "../../components/ui/badge";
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
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

// Define types
interface Task {
  id: string;
  description: string;
  assignedTo: string;
  avatar: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "In Progress" | "Completed";
}

const tasks: Task[] = [
  {
    id: "TSK-1006",
    description: "Follow up on customer feedback from recent flight",
    assignedTo: "John Davis",
    avatar: "JD",
    dueDate: "May 24, 2025",
    priority: "Low",
    status: "Completed",
  },
  {
    id: "TSK-1002",
    description: "Review Invoice Draft for Miami–Aspen charter",
    assignedTo: "Emily Roberts",
    avatar: "ER",
    dueDate: "May 25, 2025",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "TSK-1005",
    description: "Update aircraft maintenance schedule for Gulfstream G650",
    assignedTo: "Robert Johnson",
    avatar: "RJ",
    dueDate: "May 27, 2025",
    priority: "High",
    status: "Pending",
  },
  {
    id: "TSK-1001",
    description: "Follow-up with Charter Client regarding booking confirmation",
    assignedTo: "John Davis",
    avatar: "JD",
    dueDate: "May 28, 2025",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "TSK-1003",
    description: "Finalize Flight Schedule for Memorial Day weekend",
    assignedTo: "Sarah Thompson",
    avatar: "ST",
    dueDate: "May 29, 2025",
    priority: "High",
    status: "Completed",
  },
  {
    id: "TSK-1004",
    description: "Prepare monthly sales report for executive team",
    assignedTo: "Michael Chen",
    avatar: "MC",
    dueDate: "May 31, 2025",
    priority: "Medium",
    status: "In Progress",
  },
];

export default function TaskManagement() {
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [priorityFilter, setPriorityFilter] = useState("All Priorities");
  const [assigneeFilter, setAssigneeFilter] = useState("All Assignees");
  const [dueDate, setDueDate] = useState("");

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedTasks(new Set(tasks.map((t) => t.id)));
    } else {
      setSelectedTasks(new Set());
    }
  };

  const handleSelectTask = (id: string) => {
    const newSelected = new Set(selectedTasks);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTasks(newSelected);
  };

  const isAnySelected = selectedTasks.size > 0;

  return (
    <div className="space-y-6  min-h-screen">
      <div>
        <h1 className="text-3xl font-bold">Task Management</h1>
        <p className="text-muted-foreground">
          Track and manage team tasks and assignments
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Tasks</p>
            <p className="text-2xl font-bold">6</p>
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
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <p className="text-2xl font-bold">2</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <p className="text-2xl font-bold">2</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search tasks..."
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
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Priorities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Priorities">All Priorities</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Assignees" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Assignees">All Assignees</SelectItem>
              <SelectItem value="John Davis">John Davis</SelectItem>
              <SelectItem value="Emily Roberts">Emily Roberts</SelectItem>
              <SelectItem value="Robert Johnson">Robert Johnson</SelectItem>
              <SelectItem value="Sarah Thompson">Sarah Thompson</SelectItem>
              <SelectItem value="Michael Chen">Michael Chen</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Due Date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="px-3 py-1">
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
                    selectedTasks.size === tasks.length && tasks.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Task ID</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedTasks.has(task.id)}
                    onCheckedChange={() => handleSelectTask(task.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{task.id}</TableCell>
                <TableCell>{task.description}</TableCell>
                <TableCell className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                    {task.avatar}
                  </div>
                  {task.assignedTo}
                </TableCell>
                <TableCell>{task.dueDate}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      task.priority === "Low"
                        ? "bg-green-100 text-green-800"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }
                  >
                    {task.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      task.status === "Completed"
                        ? "bg-green-100 text-green-800"
                        : task.status === "In Progress"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }
                  >
                    {task.status}
                  </Badge>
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
                Showing 6 of 6 tasks
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-4">
        <Button variant="outline" disabled={!isAnySelected}>
          <CheckCircle className="w-4 h-4 mr-1" /> Complete Selected
        </Button>
        <Button>
          <Plus className="w-4 h-4 mr-1" /> Create New Task
        </Button>
      </div>
    </div>
  );
}
