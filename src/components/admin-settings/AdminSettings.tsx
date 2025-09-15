import { CheckSquare, HelpCircle, Lock, Shield, User } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";

interface Notification {
  id: string;
  label: string;
  checked: boolean;
}

const notifications: Notification[] = [
  { id: "1", label: "New bookings", checked: true },
  { id: "2", label: "Payment alerts", checked: true },
  { id: "3", label: "System alerts", checked: true },
];

interface PasswordRule {
  id: string;
  label: string;
  checked: boolean;
}

const passwordRules: PasswordRule[] = [
  { id: "1", label: "Require uppercase letters", checked: true },
  { id: "2", label: "Require numbers", checked: true },
  { id: "3", label: "Require special characters", checked: true },
];

export default function AdminSettings() {
  const [apiKey, setApiKey] = useState("sk_live_xxxxxxxxxxxxxxxxxxxxxx");
  const [webhookUrl, setWebhookUrl] = useState(
    "https://api.nexflight.com/webhooks"
  );
  const [selectedNotifications, setSelectedNotifications] = useState<
    Set<string>
  >(new Set(notifications.map((n) => n.id)));
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [selectedRules, setSelectedRules] = useState<Set<string>>(
    new Set(passwordRules.map((r) => r.id))
  );
  const [siteName, setSiteName] = useState("NEXFLIGHT Admin");
  const [supportEmail, setSupportEmail] = useState("support@nexflight.com");
  const [contactPhone, setContactPhone] = useState("+1 (800) 555-1234");

  const handleRegenerateApiKey = () => {
    // Simulate regenerating API key
    setApiKey("sk_live_newkeyxxxxxxxxxxxxxxxxxx");
  };

  const handleToggleRule = (id: string) => {
    const newSelected = new Set(selectedRules);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRules(newSelected);
  };

  const handleToggleNotification = (id: string) => {
    const newSelected = new Set(selectedNotifications);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedNotifications(newSelected);
  };

  return (
    <div className="space-y-6  min-h-screen">
      <div>
        <h1 className="text-3xl font-bold">Admin Settings</h1>
        <p className="text-muted-foreground">
          Configure system-wide settings and preferences
        </p>
      </div>

      {/* Main Settings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="border hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold">General Settings</h3>
                <p className="text-sm text-gray-500">
                  Company information, branding, and regional preferences
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <Lock className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold">Security Settings</h3>
                <p className="text-sm text-gray-500">
                  Password policies, 2FA, and access controls
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">User Management</h3>
                <p className="text-sm text-gray-500">
                  Manage team members and their permissions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Settings */}
      <Card className="border">
        <CardHeader>
          <CardTitle>Quick Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="general" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="api">API Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="general">
              <div className="p-6 bg-white rounded-lg shadow-sm border">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="site-name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Site Name
                    </label>
                    <Input
                      id="site-name"
                      type="text"
                      value={siteName}
                      onChange={(e) => setSiteName(e.target.value)}
                      placeholder="NEXFLIGHT Admin"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="support-email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Support Email
                    </label>
                    <Input
                      id="support-email"
                      type="email"
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      placeholder="support@nexflight.com"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Contact Phone
                    </label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+1 (800) 555-1234"
                      className="w-full"
                    />
                  </div>

                  <Button className="mt-4 w-full md:w-auto">
                    View All General Settings
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="security">
              <div className="p-6 bg-white rounded-lg shadow-sm border">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="session-timeout"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Session Timeout (minutes)
                    </label>
                    <Input
                      id="session-timeout"
                      type="number"
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(e.target.value)}
                      placeholder="30"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Password Policy
                    </h3>
                    <ul className="space-y-2">
                      {passwordRules.map((rule) => (
                        <li key={rule.id} className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleRule(rule.id)}
                            className={`w-4 h-4 flex items-center justify-center rounded border cursor-pointer ${
                              selectedRules.has(rule.id)
                                ? "bg-blue-600 border-blue-600"
                                : "border-gray-300"
                            }`}
                          >
                            {selectedRules.has(rule.id) && (
                              <CheckSquare className="w-3 h-3 text-white" />
                            )}
                          </button>
                          <span className="text-sm text-gray-700">
                            {rule.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="mt-4 w-full md:w-auto">
                    View All Security Settings
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="notifications">
              <div className="p-6 bg-white rounded-lg shadow-sm border">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Email Notifications
                </h3>
                <ul className="space-y-2">
                  {notifications.map((notification) => (
                    <li
                      key={notification.id}
                      className="flex items-center gap-2"
                    >
                      <button
                        onClick={() =>
                          handleToggleNotification(notification.id)
                        }
                        className={`w-4 h-4 flex items-center justify-center rounded border cursor-pointer ${
                          selectedNotifications.has(notification.id)
                            ? "bg-blue-600 border-blue-600"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedNotifications.has(notification.id) && (
                          <CheckSquare className="w-3 h-3 text-white" />
                        )}
                      </button>
                      <span className="text-sm text-gray-700">
                        {notification.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button className="mt-4 w-full md:w-auto">
                  View Notification Center
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="api">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    API Key
                  </label>
                  <div className="flex gap-2">
                    <Input value={apiKey} readOnly className="flex-1" />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRegenerateApiKey}
                    >
                      Regenerate
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Webhook URL
                  </label>
                  <Input
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    placeholder="https://api.nexflight.com/webhooks"
                  />
                </div>

                <Button className="mt-4">Save API Settings</Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Alert className="bg-blue-50 border-blue-200">
        {/* <div className='bg-blue-100'> */}
        <HelpCircle className="h-4 w-4 text-blue-600 bg-blue-100 " />
        {/* </div> */}
        <AlertTitle>Need Help with Settings?</AlertTitle>
        <AlertDescription>
          Our documentation provides detailed information about all available
          settings and best practices for configuring your system.
        </AlertDescription>
        <Button className="w-fit bg-blue-100 text-black border border-blue-300 cursor-pointer hover:bg-blue-100">
          View Documentation
        </Button>
      </Alert>
    </div>
  );
}
