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
  ArrowRight,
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
import { ScrollArea } from "../../components/ui/scroll-area";

// Define types
interface Task {
  id: string;
  description: string;
  assignedTo: string;
  avatar: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "In Progress" | "Completed";
  category: string;
  createdBy: string;
  createdDate: string;
  assignedToEmail: string;
  relatedTo?: {
    type: string;
    id: string;
    description: string;
  };
  notes?: string;
  comments?: Array<{
    author: string;
    date: string;
    content: string;
  }>;
}

const tasks: Task[] = [
  {
    id: "TSK-1006",
    description: "Follow up on customer feedback from recent LAX-LAS flight",
    assignedTo: "John Davis",
    avatar: "JD",
    dueDate: "May 24, 2025",
    priority: "Low",
    status: "Completed",
    category: "Customer Service",
    createdBy: "Emily Roberts",
    createdDate: "May 18, 2025",
    assignedToEmail: "john.davis@nexflight.com",
    relatedTo: {
      type: "Booking",
      id: "BKG-23984",
      description: "LAX-LAS Charter",
    },
    notes:
      "Customer mentioned issues with in-flight catering. Need to address and offer compensation if necessary.",
    comments: [
      {
        author: "John Davis",
        date: "May 20, 2025",
        content:
          "Spoke with customer. Issued a $500 credit for the inconvenience. They were satisfied with the resolution.",
      },
      {
        author: "Emily Roberts",
        date: "May 21, 2025",
        content:
          "Great job resolving this! I've updated their customer profile with a note about their preferred catering options for future flights.",
      },
    ],
  },
  {
    id: "TSK-1002",
    description: "Review Invoice Draft for Miami–Aspen charter",
    assignedTo: "Emily Roberts",
    avatar: "ER",
    dueDate: "May 25, 2025",
    priority: "Medium",
    status: "Pending",
    category: "Finance",
    createdBy: "Michael Chen",
    createdDate: "May 20, 2025",
    assignedToEmail: "emily.roberts@nexflight.com",
  },
  {
    id: "TSK-1005",
    description: "Update aircraft maintenance schedule for Gulfstream G650",
    assignedTo: "Robert Johnson",
    avatar: "RJ",
    dueDate: "May 27, 2025",
    priority: "High",
    status: "Pending",
    category: "Maintenance",
    createdBy: "Sarah Thompson",
    createdDate: "May 22, 2025",
    assignedToEmail: "robert.johnson@nexflight.com",
  },
  {
    id: "TSK-1001",
    description: "Follow-up with Charter Client regarding booking confirmation",
    assignedTo: "John Davis",
    avatar: "JD",
    dueDate: "May 28, 2025",
    priority: "High",
    status: "In Progress",
    category: "Customer Service",
    createdBy: "Emily Roberts",
    createdDate: "May 19, 2025",
    assignedToEmail: "john.davis@nexflight.com",
  },
  {
    id: "TSK-1003",
    description: "Finalize Flight Schedule for Memorial Day weekend",
    assignedTo: "Sarah Thompson",
    avatar: "ST",
    dueDate: "May 29, 2025",
    priority: "High",
    status: "Completed",
    category: "Operations",
    createdBy: "Michael Chen",
    createdDate: "May 21, 2025",
    assignedToEmail: "sarah.thompson@nexflight.com",
  },
  {
    id: "TSK-1004",
    description: "Prepare monthly sales report for executive team",
    assignedTo: "Michael Chen",
    avatar: "MC",
    dueDate: "May 31, 2025",
    priority: "Medium",
    status: "In Progress",
    category: "Reporting",
    createdBy: "Emily Roberts",
    createdDate: "May 23, 2025",
    assignedToEmail: "michael.chen@nexflight.com",
  },
];

export default function TaskManagement() {
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [priorityFilter, setPriorityFilter] = useState("All Priorities");
  const [assigneeFilter, setAssigneeFilter] = useState("All Assignees");
  const [dueDate, setDueDate] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [newComment, setNewComment] = useState("");

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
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

  // Filter tasks
  const getFilteredTasks = () => {
    let filtered = tasks;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (task) =>
          task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          task.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "All Status") {
      filtered = filtered.filter((task) => task.status === statusFilter);
    }

    // Apply priority filter
    if (priorityFilter !== "All Priorities") {
      filtered = filtered.filter((task) => task.priority === priorityFilter);
    }

    // Apply assignee filter
    if (assigneeFilter !== "All Assignees") {
      filtered = filtered.filter((task) => task.assignedTo === assigneeFilter);
    }

    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  const handleViewTask = (task: Task) => {
    setSelectedTask(task);
    setIsSheetOpen(true);
  };

  const handlePostComment = () => {
    if (newComment.trim() && selectedTask) {
      // In a real app, this would update the task's comments
      console.log("Posting comment:", newComment);
      setNewComment("");
    }
  };

  const handleUpdateStatus = (status: string) => {
    if (selectedTask) {
      // In a real app, this would update the task status
      console.log("Updating status to:", status);
    }
  };

  return (
    <div className="space-y-6  min-h-screen">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Task Management</h1>
          <p className="text-muted-foreground">
            Track and manage team tasks and assignments
          </p>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            variant="outline"
            disabled={!isAnySelected}
            className="cursor-pointer"
          >
            <CheckCircle className="w-4 h-4 mr-1" /> Complete Selected
          </Button>
          <Button className="cursor-pointer bg-primaryColor hover:bg-primaryColor/90">
            <Plus className="w-4 h-4 mr-1" /> Create New Task
          </Button>
        </div>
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
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("All Status");
              setPriorityFilter("All Priorities");
              setAssigneeFilter("All Assignees");
              setDueDate("");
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
                    selectedTasks.size === filteredTasks.length &&
                    filteredTasks.length > 0
                  }
                  onCheckedChange={(checked) =>
                    handleSelectAll(checked as boolean)
                  }
                  className="cursor-pointer"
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
            {filteredTasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedTasks.has(task.id)}
                    onCheckedChange={() => handleSelectTask(task.id)}
                    className="cursor-pointer"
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
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                    onClick={() => handleViewTask(task)}
                  >
                    <Eye className="w-4 h-4" /> View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 cursor-pointer"
                  >
                    <Edit className="w-4 h-4" /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 text-red-600 hover:bg-red-50 cursor-pointer"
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
                Showing {filteredTasks.length} of {tasks.length} tasks
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      {/* Task Details Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-[600px] sm:w-[700px] gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-2xl font-bold">Task Details</SheetTitle>
            <SheetDescription>
              {selectedTask && `${selectedTask.id} - ${selectedTask.category}`}
            </SheetDescription>
          </SheetHeader>

          {selectedTask && (
            <ScrollArea className="h-[calc(100vh-100px)]">
              <div className="space-y-6 px-5 pb-5">
                {/* Description */}
                <div className="p-4 border rounded-lg">
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="text-gray-700">{selectedTask.description}</p>
                </div>

                {/* Assignment and Creation Details */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Assigned To</h3>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                        {selectedTask.avatar}
                      </div>
                      <div>
                        <p className="font-medium">{selectedTask.assignedTo}</p>
                        <p className="text-sm text-gray-500">
                          {selectedTask.assignedToEmail}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Created By</h3>
                    <div>
                      <p className="font-medium">{selectedTask.createdBy}</p>
                      <p className="text-sm text-gray-500">
                        {selectedTask.createdDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Task Metadata */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Due Date</p>
                    <p className="font-bold text-lg">{selectedTask.dueDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <div className="mt-1">
                      <Badge
                        className={
                          selectedTask.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : selectedTask.status === "In Progress"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }
                      >
                        {selectedTask.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Priority</p>
                    <div className="mt-1">
                      <Badge
                        className={
                          selectedTask.priority === "Low"
                            ? "bg-green-100 text-green-800"
                            : selectedTask.priority === "Medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }
                      >
                        {selectedTask.priority}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="font-bold text-lg">{selectedTask.category}</p>
                  </div>
                </div>

                {/* Related To */}
                {selectedTask.relatedTo && (
                  <div className="p-4 border rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Related To</h3>
                    <div className="flex items-center gap-3">
                      <Button className="bg-blue-600 text-white">
                        {selectedTask.relatedTo.type}
                      </Button>
                      <span className="font-medium">
                        {selectedTask.relatedTo.id}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">
                        {selectedTask.relatedTo.description}
                      </span>
                    </div>
                  </div>
                )}

                {/* Notes */}
                {selectedTask.notes && (
                  <div className="p-4 border rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Notes</h3>
                    <p className="text-gray-700">{selectedTask.notes}</p>
                  </div>
                )}

                {/* Comments */}
                {selectedTask.comments && selectedTask.comments.length > 0 && (
                  <div className="p-4 border rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Comments</h3>
                    <div className="space-y-4">
                      {selectedTask.comments.map((comment, index) => (
                        <div
                          key={index}
                          className="border-l-2 border-gray-200 pl-4"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">
                              {comment.author}
                            </span>
                            <span className="text-sm text-gray-500">
                              ({comment.date})
                            </span>
                          </div>
                          <p className="text-gray-700">{comment.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add Comment */}
                <div className="p-4 border rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Add Comment</h3>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your comment here..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={handlePostComment} variant="outline">
                      Post
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="flex-1 gap-2">
                    <Edit className="w-4 h-4" />
                    Edit Task
                  </Button>
                  {selectedTask.relatedTo && (
                    <Button variant="outline" className="flex-1 gap-2">
                      <Eye className="w-4 h-4" />
                      View Booking
                    </Button>
                  )}
                </div>

                {/* Update Status */}
                <div className="p-4 border rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Update Status</h3>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateStatus("Pending")}
                    >
                      Pending
                    </Button>
                    <Button
                      size="sm"
                      className="bg-blue-600 text-white"
                      onClick={() => handleUpdateStatus("In Progress")}
                    >
                      In Progress
                    </Button>
                    <Button
                      size="sm"
                      className="bg-red-600 text-white"
                      onClick={() => handleUpdateStatus("Canceled")}
                    >
                      Canceled
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
