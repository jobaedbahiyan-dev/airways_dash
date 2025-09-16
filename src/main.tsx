import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import App from "./App";
import "./App.css";
import AdminSettings from "./components/admin-settings/AdminSettings";
import Aircraft from "./components/aircraft/Aircraft";
import BookingManagement from "./components/booking-management/BookingManagement";
import ClientsManagement from "./components/ClientsManagement/ClientsManagement";
import CustomerManagement from "./components/customer-management/CustomerManagement";
import FlightManagement from "./components/flight-management/FlightManagement";
import FlightRequestsManagement from "./components/flight-requests/FlightRequestsManagement";
import InvoiceManagement from "./components/invoice-management/InvoiceManagement";
import ManageOperators from "./components/manage-operators/ManageOperators";
import Notifications from "./components/Notifications/Notifications";
import SalesReports from "./components/sales-reports/SalesReports";
import TaskManagement from "./components/task-management/TaskManagement";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import Overview from "./pages/dashboard/Overview";
import Fleet from "./components/fleet/Fleet";
import ViewAirCraftSubmission from "./components/view-aircraft-submission/ViewAirCraftSubmission";
import AddNewAirCraft from "./components/add-new-aircraft/AddNewAirCraft";

const rootElement = document.getElementById("root") as HTMLElement;

ReactDOM.createRoot(rootElement).render(
  <BrowserRouter>
    <Routes>
      {/* Public routes (no sidebar) */}
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/sign-up" element={<SignUp />} />

      {/* Dashboard routes (with sidebar) */}
      <Route path="/" element={<App />}>
        {/* Default redirect to overview */}
        <Route index element={<Navigate to="/overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="bookings" element={<BookingManagement />} />
        <Route path="flights" element={<FlightManagement />} />
        <Route path="customers" element={<CustomerManagement />} />
        <Route path="clients" element={<ClientsManagement />} />
        <Route path="flight-requests" element={<FlightRequestsManagement />} />
        <Route path="aircraft" element={<Aircraft />} />
        <Route path="fleet" element={<Fleet />} />
        <Route path="invoice" element={<InvoiceManagement />} />
        <Route path="operators" element={<ManageOperators />} />
        <Route path="task" element={<TaskManagement />} />
        <Route path="report" element={<SalesReports />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route
          path="view-aircraft-submission"
          element={<ViewAirCraftSubmission />}
        />
        <Route path="add-new-aircraft" element={<AddNewAirCraft />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
