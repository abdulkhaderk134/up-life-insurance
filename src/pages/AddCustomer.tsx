import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AddCustomer() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerId: "",
    fullName: "",
    email: "",
    mobileNumber: "",
    aadharNo: "",
    panNo: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Customer data submitted:", form);

    alert("Customer added successfully!");
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center pt-8 px-4 bg-muted/20">

      {/* Back Button */}
      <button
        onClick={() => navigate("/admin")}
        className="flex items-center gap-2 mb-6 text-primary hover:text-primary/80 font-medium self-start"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Customer List
      </button>

      {/* Main Card */}
      <Card className="w-full max-w-2xl glass-card shadow-2xl rounded-2xl border border-primary/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-center text-2xl font-semibold text-primary">
            Add New Customer
          </CardTitle>
          <p className="text-center text-sm text-muted-foreground">
            Enter customer details below to register a new customer.
          </p>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2"
          >

            {/* Customer ID */}
            <Input
              name="customerId"
              placeholder="Customer ID (10 digits)"
              value={form.customerId}
              required
              maxLength={10}
              pattern="[0-9]{10}"
              onChange={handleChange}
            />

            {/* Full Name */}
            <Input
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
            />

            {/* Email */}
            <Input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            {/* Mobile Number */}
            <Input
              name="mobileNumber"
              placeholder="Mobile Number"
              value={form.mobileNumber}
              required
              maxLength={10}
              pattern="[0-9]{10}"
              onChange={handleChange}
            />

            {/* Aadhaar Number */}
            <Input
              name="aadharNo"
              placeholder="Aadhaar Number (12 digits)"
              value={form.aadharNo}
              required
              maxLength={12}
              pattern="[0-9]{12}"
              onChange={handleChange}
            />

            {/* PAN Number */}
            <Input
              name="panNo"
              placeholder="PAN Number (ABCDE1234F)"
              value={form.panNo}
              required
              maxLength={10}
              pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
              onChange={handleChange}
            />

            {/* Address - Full Width */}
            <div className="col-span-1 md:col-span-2">
              <Input
                name="address"
                placeholder="Residential Address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit Button Full Width */}
            <div className="col-span-1 md:col-span-2 mt-2">
              <Button type="submit" className="w-full h-11 text-md">
                Add Customer
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>

    </div>
  );
}
