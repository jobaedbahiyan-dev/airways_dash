import React, { useState } from "react";
import { Calendar, MapPin, Plane, Upload, User } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";

function AddNewAircraft() {
  const [formData, setFormData] = useState({
    operatorName: "",
    email: "",
    phoneNumber: "",
    companyLogo: null,
    aircraftName: "",
    aircraftType: "",
    tailNumber: "",
    passengerCapacity: "",
    range: "",
    aircraftDescription: "",
    availableFrom: "",
    availableTo: "",
    baseAirport: "",
    amenities: {
      wifi: false,
      lavatory: false,
      entertainment: false,
      pets: false,
    },
    hourlyRate: "",
    additionalNotes: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      amenities: {
        ...prev.amenities,
        [amenity]: checked,
      },
    }));
  };

  const handleFileUpload = (field: string) => {
    // Mock file upload
    console.log(`Upload file for ${field}`);
  };

  return (
    <div className="min-h-screen p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create New Aircraft</h1>
        <p className="text-muted-foreground">
          Create a new aircraft for your fleet
        </p>
      </div>
      {/* Operator Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Operator Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="operatorName">
                Operator Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="operatorName"
                placeholder="e.g. SkyWing Aviation"
                value={formData.operatorName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("operatorName", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="e.g. operator@skywing.com"
                value={formData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("email", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phoneNumber"
                placeholder="e.g. +1 (555) 555-7890"
                value={formData.phoneNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("phoneNumber", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyLogo">Company Logo (Optional)</Label>
              <div
                className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-gray-400 transition-colors cursor-pointer"
                onClick={() => handleFileUpload("companyLogo")}
              >
                <Upload className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-600 mb-1">Upload Logo</span>
                <span className="text-xs text-gray-400">
                  Recommended size: 200x200 pixels. Max file size: 2MB
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Aircraft Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="w-5 h-5" />
            Aircraft Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="aircraftName">
                Aircraft Name / Model <span className="text-red-500">*</span>
              </Label>
              <Input
                id="aircraftName"
                placeholder="e.g. Gulfstream G650"
                value={formData.aircraftName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("aircraftName", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="aircraftType">
                Aircraft Type <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.aircraftType}
                onValueChange={(value) =>
                  handleInputChange("aircraftType", value)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select aircraft type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light-jet">Light Jet</SelectItem>
                  <SelectItem value="mid-size-jet">Mid-size Jet</SelectItem>
                  <SelectItem value="heavy-jet">Heavy Jet</SelectItem>
                  <SelectItem value="ultra-long-range">
                    Ultra Long Range
                  </SelectItem>
                  <SelectItem value="turboprop">Turboprop</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tailNumber">
                Tail Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="tailNumber"
                placeholder="e.g. N650GS"
                value={formData.tailNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("tailNumber", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="passengerCapacity">
                Passenger Capacity <span className="text-red-500">*</span>
              </Label>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-400" />
                <Input
                  id="passengerCapacity"
                  placeholder="e.g. 14"
                  value={formData.passengerCapacity}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("passengerCapacity", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="range">
                Range (in nautical miles){" "}
                <span className="text-red-500">*</span>
              </Label>
              <Input
                id="range"
                placeholder="e.g. 7000"
                value={formData.range}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("range", e.target.value)
                }
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="aircraftDescription">Aircraft Description</Label>
              <Textarea
                id="aircraftDescription"
                placeholder="Provide a detailed description of the aircraft..."
                value={formData.aircraftDescription}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  handleInputChange("aircraftDescription", e.target.value)
                }
                className="min-h-[100px]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Aircraft Images */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Aircraft Images <span className="text-red-500">*</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Upload high-quality images of your aircraft (exterior and
              interior). Max 5 images. Recommended size 1200x800 pixels. Max
              file size: 5MB per image.
            </p>
            <div
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-gray-400 transition-colors cursor-pointer"
              onClick={() => handleFileUpload("aircraftImages")}
            >
              <Upload className="w-12 h-12 text-gray-400 mb-4" />
              <span className="text-lg text-gray-600 mb-2">
                Upload Aircraft Images
              </span>
              <span className="text-sm text-gray-400">
                Click to browse or drag and drop images here
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Availability & Location */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Availability & Location
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="availableFrom">
                Available From <span className="text-red-500">*</span>
              </Label>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <Input
                  id="availableFrom"
                  type="date"
                  value={formData.availableFrom}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("availableFrom", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="availableTo">Available To (Optional)</Label>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <Input
                  id="availableTo"
                  type="date"
                  value={formData.availableTo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("availableTo", e.target.value)
                  }
                />
              </div>
              <p className="text-xs text-gray-500">
                Leave blank if availability is ongoing
              </p>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="baseAirport">
                Base Airport / Location <span className="text-red-500">*</span>
              </Label>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <Input
                  id="baseAirport"
                  placeholder="Select base airport"
                  value={formData.baseAirport}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("baseAirport", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Amenities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="w-5 h-5" />
            Amenities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Wi-Fi Available</div>
                <div className="text-sm text-gray-500">
                  Aircraft has in-flight Wi-Fi connectivity
                </div>
              </div>
              <Switch
                checked={formData.amenities.wifi}
                onCheckedChange={(checked) =>
                  handleAmenityChange("wifi", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Lavatory</div>
                <div className="text-sm text-gray-500">
                  Aircraft has an onboard lavatory
                </div>
              </div>
              <Switch
                checked={formData.amenities.lavatory}
                onCheckedChange={(checked) =>
                  handleAmenityChange("lavatory", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Entertainment System</div>
                <div className="text-sm text-gray-500">
                  Aircraft has audio/video entertainment
                </div>
              </div>
              <Switch
                checked={formData.amenities.entertainment}
                onCheckedChange={(checked) =>
                  handleAmenityChange("entertainment", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Pets Allowed</div>
                <div className="text-sm text-gray-500">
                  Passengers can bring pets onboard
                </div>
              </div>
              <Switch
                checked={formData.amenities.pets}
                onCheckedChange={(checked) =>
                  handleAmenityChange("pets", checked)
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-lg">$</span>
            Pricing
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="hourlyRate">
              Hourly Rate (USD) <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                $
              </span>
              <Input
                id="hourlyRate"
                placeholder="e.g. 8500"
                className="pl-8"
                value={formData.hourlyRate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("hourlyRate", e.target.value)
                }
              />
            </div>
            <p className="text-sm text-gray-500">
              Enter the hourly rate for chartering this aircraft. This rate
              should include crew costs and standard catering.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Additional Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-lg">+</span>
            Additional Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="additionalNotes">Notes (Optional)</Label>
            <Textarea
              id="additionalNotes"
              placeholder="Any additional information about the aircraft or availability..."
              value={formData.additionalNotes}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                handleInputChange("additionalNotes", e.target.value)
              }
              className="min-h-[120px]"
            />
            <p className="text-sm text-gray-500">
              Include any special considerations, minimum booking requirements,
              or other relevant information.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-center space-x-4">
        <Button variant="outline">Save as Draft</Button>
        <Button>Submit Aircraft</Button>
      </div>
    </div>
  );
}

export default AddNewAircraft;
