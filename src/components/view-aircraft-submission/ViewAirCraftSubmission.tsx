import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";

import {
  Building2,
  Plane,
  Phone,
  Mail,
  Users,
  Navigation,
  FileText,
  Image,
  Calendar,
  MapPin,
  Wifi,
  Monitor,
  Utensils,
  Heart,
  DollarSign,
  Clock,
  Plus,
  Shield,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Switch } from "../ui/switch";

const ViewAirCraftSubmission = () => {
  // Sample data - replace with actual data
  const operatorData = {
    name: "SkyWings Aviation",
    email: "operations@skywings.com",
    phone: "+1 (305) 555-7890",
    companyLogo: null,
  };

  const aircraftData = {
    nameModel: "Gulfstream G650",
    type: "Business Jet",
    tailNumber: "N650GX",
    passengerCapacity: 14,
    range: 7000,
    description:
      "A state-of-the-art ultra-long-range business jet featuring advanced avionics, spacious cabin with premium amenities, and exceptional fuel efficiency. Perfect for transcontinental flights with maximum comfort and luxury.",
  };

  const availabilityData = {
    availableFrom: "2024-01-15",
    availableTo: null, // ongoing availability
    baseAirport: "Miami International Airport (MIA)",
  };

  const amenities = {
    wifiAvailable: true,
    entertainmentSystem: true,
    lavatory: true,
    petsAllowed: true,
  };

  const pricingData = {
    hourlyRate: 8500,
  };

  const additionalNotes = {
    notes:
      "Aircraft is equipped with satellite communications and can accommodate special dietary requirements with 48-hour advance notice. Preferred for international flights due to extended range capabilities. Pet transport requires health certificates and advance approval.",
  };

  const adminReview = {
    reviewNotes:
      "Aircraft documentation verified. Insurance certificates up to date. Operator has excellent safety record with 5-star rating. Recommended for approval.",
    verificationStatus: true,
    approvalStatus: "pending", // "approved", "rejected", "pending"
  };

  return (
    <div className="space-y-6 min-h-screen">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">View Aircraft Submission</h1>
          <p className="text-muted-foreground">
            Review and approve aircraft submissions from operators
          </p>
        </div>
        <Badge className="bg-yellow-100 text-yellow-800 h-8 px-4 font-bold shadow-lg">
          Pending
        </Badge>
      </div>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <Building2 className="w-5 h-5" />
            Operator Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Operator Name
                </label>
                <p className="text-lg font-semibold text-gray-900">
                  {operatorData.name}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Phone Number
                </label>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">{operatorData.phone}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Email
                </label>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">{operatorData.email}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Company Logo
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
                  <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">No logo uploaded</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Recommended size: 200x200 pixels, Max file size: 2MB
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Availability & Location Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <Calendar className="w-5 h-5" />
            Availability & Location
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Available From
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">
                    {new Date(
                      availabilityData.availableFrom
                    ).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Base Airport / Location
                </label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">
                    {availabilityData.baseAirport}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Available To
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">
                    {availabilityData.availableTo ? (
                      new Date(
                        availabilityData.availableTo
                      ).toLocaleDateString()
                    ) : (
                      <span className="text-green-600 font-medium">
                        Ongoing availability
                      </span>
                    )}
                  </p>
                </div>
                {!availabilityData.availableTo && (
                  <p className="text-xs text-gray-500 mt-1">
                    Leave blank if availability is ongoing
                  </p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Aircraft Details Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <Plane className="w-5 h-5" />
            Aircraft Details
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Aircraft Name / Model
                </label>
                <p className="text-lg font-semibold text-gray-900">
                  {aircraftData.nameModel}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Tail Number
                </label>
                <p className="text-gray-900 font-mono bg-gray-100 px-3 py-1 rounded inline-block">
                  {aircraftData.tailNumber}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Range (in nautical miles)
                </label>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">
                    {aircraftData.range.toLocaleString()} nm
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Aircraft Type
                </label>
                <Badge variant="secondary" className="text-sm">
                  {aircraftData.type}
                </Badge>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 mb-1 block">
                  Passenger Capacity
                </label>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <p className="text-gray-900">
                    {aircraftData.passengerCapacity} passengers
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Aircraft Description
            </label>
            <div className="bg-gray-50 rounded-lg p-4 border">
              <p className="text-gray-700 leading-relaxed">
                {aircraftData.description}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Amenities Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <Wifi className="w-5 h-5" />
            Amenities
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex items-center gap-2">
                  <Wifi className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">
                        Wi-Fi Available
                      </p>
                      <Badge
                        variant={
                          amenities.wifiAvailable ? "default" : "secondary"
                        }
                        className="m-auto"
                      >
                        {amenities.wifiAvailable
                          ? "Available"
                          : "Not Available"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {amenities.wifiAvailable
                        ? "Aircraft has in-flight Wi-Fi connectivity"
                        : "No Wi-Fi available"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-purple-600" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">
                        Entertainment System
                      </p>

                      <Badge
                        variant={
                          amenities.entertainmentSystem
                            ? "default"
                            : "secondary"
                        }
                        className="m-auto"
                      >
                        {amenities.entertainmentSystem
                          ? "Available"
                          : "Not Available"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {amenities.entertainmentSystem
                        ? "Aircraft has audio/video entertainment"
                        : "No entertainment system"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">Lavatory</p>
                      <Badge
                        variant={amenities.lavatory ? "default" : "secondary"}
                        className="m-auto"
                      >
                        {amenities.lavatory ? "Available" : "Not Available"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {amenities.lavatory
                        ? "Aircraft has an onboard lavatory"
                        : "No lavatory available"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-600" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">Pets Allowed</p>
                      <Badge
                        variant={
                          amenities.petsAllowed ? "default" : "secondary"
                        }
                        className="m-auto"
                      >
                        {amenities.petsAllowed ? "Allowed" : "Not Allowed"}
                      </Badge>
                    </div>

                    <p className="text-sm text-gray-600">
                      {amenities.petsAllowed
                        ? "Passengers can bring pets onboard"
                        : "Pets not allowed"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Pricing Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <DollarSign className="w-5 h-5" />
            Pricing
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">
                Hourly Rate (USD)
              </label>
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <span className="text-3xl font-bold text-gray-900">
                  ${pricingData.hourlyRate.toLocaleString()}
                </span>
                <div className="flex items-center gap-1 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">per hour</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Enter the hourly rate for chartering this aircraft. This rate
                should include crew costs and standard catering.
              </p>
            </div>

            <Separator />
          </div>
        </CardContent>
      </Card>
      {/* Additional Notes Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <Plus className="w-5 h-5" />
            Additional Notes
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">
              Notes (Optional)
            </label>
            <div className="bg-gray-50 rounded-lg p-4 border min-h-[120px]">
              <p className="text-gray-700 leading-relaxed">
                {additionalNotes.notes}
              </p>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Include any special considerations, minimum booking requirements,
              or other relevant information.
            </p>
          </div>
        </CardContent>
      </Card>
      {/* Admin Review Card */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-slate-800">
            <Shield className="w-5 h-5" />
            Admin Review
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">
              Review Notes
            </label>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-slate-700 leading-relaxed">
                {adminReview.reviewNotes}
              </p>
              <p className="text-xs text-blue-600 mt-2 font-medium">
                (Visible to admins only)
              </p>
            </div>
          </div>

          <Separator />

          <div className="bg-gray-100 p-4 rounded-lg">
            <label className="text-sm font-medium text-gray-600 mb-1 block">
              Verification Status
            </label>
            <div className="flex items-center justify-between">
              <p className="text-gray-700">Mark this submission as verified</p>
              <Switch />
            </div>
          </div>

          <Separator />

          <div className="flex gap-4">
            <Button
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              disabled={adminReview.approvalStatus === "approved"}
            >
              <CheckCircle className="w-5 h-5" />
              {adminReview.approvalStatus === "approved"
                ? "Approved"
                : "Approve Listing"}
            </Button>

            <Button
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              disabled={adminReview.approvalStatus === "rejected"}
            >
              <XCircle className="w-5 h-5" />
              {adminReview.approvalStatus === "rejected"
                ? "Rejected"
                : "Reject Listing"}
            </Button>
          </div>

          {adminReview.approvalStatus === "pending" && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-yellow-800">
                  Pending Review
                </span>
              </div>
              <p className="text-yellow-700 text-sm mt-1">
                This listing is awaiting admin approval before it can be
                published.
              </p>
            </div>
          )}

          {adminReview.approvalStatus === "approved" && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-800">
                  Listing Approved
                </span>
              </div>
              <p className="text-green-700 text-sm mt-1">
                This listing has been approved and is now live on the platform.
              </p>
            </div>
          )}

          {adminReview.approvalStatus === "rejected" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="font-medium text-red-800">
                  Listing Rejected
                </span>
              </div>
              <p className="text-red-700 text-sm mt-1">
                This listing has been rejected and requires revisions before
                resubmission.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ViewAirCraftSubmission;
