"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ArrowRight, ArrowLeft, CheckCircle, Upload, Save } from "lucide-react";

export default function MsmeGrantApplication() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    islandLocation: "",

    // Business Information
    businessName: "",
    businessType: "",
    registrationNumber: "",
    taxId: "",
    yearsInOperation: "",
    employees: "",

    // Grant Request
    grantPurpose: "",
    requestedAmount: "",
    ownContribution: "",
    projectTimeline: "",

    // Supporting Documents
    businessPlan: null,
    financialStatements: null,
    quotations: null,
    taxCompliance: null,
    businessLicense: null,
    identificationDoc: null,
  });

  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  const updateFormData = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const submitApplication = () => {
    // In a real implementation, this would send data to an API endpoint
    setApplicationId("MSME-2025-" + Math.floor(10000 + Math.random() * 90000));
    setSubmitted(true);
    nextStep();
  };

  // Validation functions for each step
  const isPersonalInfoComplete = () => {
    return formData.firstName &&
           formData.lastName &&
           formData.email &&
           formData.email.includes('@') &&
           formData.phone &&
           formData.address &&
           formData.islandLocation;
  };

  const isBusinessInfoComplete = () => {
    return formData.businessName &&
           formData.businessType &&
           formData.registrationNumber &&
           formData.taxId &&
           formData.yearsInOperation &&
           formData.employees;
  };

  const isGrantRequestComplete = () => {
    return formData.grantPurpose &&
           formData.requestedAmount &&
           formData.ownContribution &&
           formData.projectTimeline;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {!submitted ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">MSME Development Grant Application</h1>
                <p className="text-muted-foreground">Complete the application form to apply for funding.</p>
              </div>
              <Badge variant="secondary" className="text-sm">Maximum Grant: $50,000</Badge>
            </div>

            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex items-center mb-2 justify-between">
                <span className="text-sm font-medium">Application Progress</span>
                <span className="text-sm font-medium">{step} of 4</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>
            </div>
          </>
        ) : null}

        <Card>
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Please provide your contact information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-1">First Name*</label>
                    <Input
                      id="firstName"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={(e) => updateFormData('firstName', e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-1">Last Name*</label>
                    <Input
                      id="lastName"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={(e) => updateFormData('lastName', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email Address*</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone Number*</label>
                  <Input
                    id="phone"
                    placeholder="(242) XXX-XXXX"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium mb-1">Mailing Address*</label>
                  <Input
                    id="address"
                    placeholder="P.O. Box or street address"
                    value={formData.address}
                    onChange={(e) => updateFormData('address', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="islandLocation" className="block text-sm font-medium mb-1">Island*</label>
                  <select
                    id="islandLocation"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.islandLocation}
                    onChange={(e) => updateFormData('islandLocation', e.target.value)}
                  >
                    <option value="">Select Island</option>
                    <option value="new-providence">New Providence</option>
                    <option value="grand-bahama">Grand Bahama</option>
                    <option value="abaco">Abaco</option>
                    <option value="andros">Andros</option>
                    <option value="eleuthera">Eleuthera</option>
                    <option value="exuma">Exuma</option>
                    <option value="berry-islands">Berry Islands</option>
                    <option value="bimini">Bimini</option>
                    <option value="cat-island">Cat Island</option>
                    <option value="long-island">Long Island</option>
                    <option value="san-salvador">San Salvador</option>
                    <option value="other">Other Family Islands</option>
                  </select>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Link href="/apply/eligibility">
                  <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Eligibility
                  </Button>
                </Link>
                <Button onClick={nextStep} disabled={!isPersonalInfoComplete()}>
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </>
          )}

          {/* Step 2: Business Information */}
          {step === 2 && (
            <>
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>Details about your business entity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium mb-1">Business Name*</label>
                  <Input
                    id="businessName"
                    placeholder="Your registered business name"
                    value={formData.businessName}
                    onChange={(e) => updateFormData('businessName', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="businessType" className="block text-sm font-medium mb-1">Business Type*</label>
                  <select
                    id="businessType"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.businessType}
                    onChange={(e) => updateFormData('businessType', e.target.value)}
                  >
                    <option value="">Select Business Type</option>
                    <option value="sole-proprietorship">Sole Proprietorship</option>
                    <option value="partnership">Partnership</option>
                    <option value="corporation">Corporation</option>
                    <option value="llc">Limited Liability Company</option>
                    <option value="cooperative">Cooperative</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="registrationNumber" className="block text-sm font-medium mb-1">Business Registration Number*</label>
                  <Input
                    id="registrationNumber"
                    placeholder="From your business registration certificate"
                    value={formData.registrationNumber}
                    onChange={(e) => updateFormData('registrationNumber', e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="taxId" className="block text-sm font-medium mb-1">Tax Identification Number*</label>
                  <Input
                    id="taxId"
                    placeholder="VAT or other tax ID"
                    value={formData.taxId}
                    onChange={(e) => updateFormData('taxId', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="yearsInOperation" className="block text-sm font-medium mb-1">Years in Operation*</label>
                    <select
                      id="yearsInOperation"
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      value={formData.yearsInOperation}
                      onChange={(e) => updateFormData('yearsInOperation', e.target.value)}
                    >
                      <option value="">Select Years</option>
                      <option value="startup">Startup/Not yet operational</option>
                      <option value="less-than-1">Less than 1 year</option>
                      <option value="1-2">1-2 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="more-than-5">More than 5 years</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="employees" className="block text-sm font-medium mb-1">Number of Employees*</label>
                    <select
                      id="employees"
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      value={formData.employees}
                      onChange={(e) => updateFormData('employees', e.target.value)}
                    >
                      <option value="">Select Number</option>
                      <option value="0">0 (Self-employed)</option>
                      <option value="1-5">1-5 employees</option>
                      <option value="6-10">6-10 employees</option>
                      <option value="11-20">11-20 employees</option>
                      <option value="21-50">21-50 employees</option>
                      <option value="50+">More than 50 employees</option>
                    </select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button onClick={prevStep} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={nextStep} disabled={!isBusinessInfoComplete()}>
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </>
          )}

          {/* Step 3: Grant Request */}
          {step === 3 && (
            <>
              <CardHeader>
                <CardTitle>Grant Request Details</CardTitle>
                <CardDescription>Provide information about your funding needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="grantPurpose" className="block text-sm font-medium mb-1">Purpose of Grant*</label>
                  <select
                    id="grantPurpose"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.grantPurpose}
                    onChange={(e) => updateFormData('grantPurpose', e.target.value)}
                  >
                    <option value="">Select Purpose</option>
                    <option value="start-up">Business Start-up</option>
                    <option value="expansion">Business Expansion</option>
                    <option value="equipment">Equipment Purchase</option>
                    <option value="technology">Technology Upgrade</option>
                    <option value="marketing">Marketing & Promotion</option>
                    <option value="training">Staff Training & Development</option>
                    <option value="working-capital">Working Capital</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="requestedAmount" className="block text-sm font-medium mb-1">Requested Amount (B$)*</label>
                    <Input
                      id="requestedAmount"
                      type="number"
                      min="1000"
                      max="50000"
                      placeholder="Maximum of $50,000"
                      value={formData.requestedAmount}
                      onChange={(e) => updateFormData('requestedAmount', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground mt-1">Grant amount must be between B$1,000 and B$50,000</p>
                  </div>
                  <div>
                    <label htmlFor="ownContribution" className="block text-sm font-medium mb-1">Your Contribution (B$)*</label>
                    <Input
                      id="ownContribution"
                      type="number"
                      min="0"
                      placeholder="Your matching contribution"
                      value={formData.ownContribution}
                      onChange={(e) => updateFormData('ownContribution', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground mt-1">Minimum 25% of the total project cost</p>
                  </div>
                </div>

                <div>
                  <label htmlFor="projectTimeline" className="block text-sm font-medium mb-1">Project Timeline*</label>
                  <select
                    id="projectTimeline"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.projectTimeline}
                    onChange={(e) => updateFormData('projectTimeline', e.target.value)}
                  >
                    <option value="">Select Timeline</option>
                    <option value="3-months">0-3 months</option>
                    <option value="6-months">3-6 months</option>
                    <option value="12-months">6-12 months</option>
                    <option value="18-months">12-18 months</option>
                    <option value="24-months">18-24 months</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="projectDescription" className="block text-sm font-medium mb-1">Project Description</label>
                  <textarea
                    id="projectDescription"
                    rows={4}
                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Describe your project and how the funds will be used"
                    onChange={(e) => updateFormData('projectDescription', e.target.value)}
                  ></textarea>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button onClick={prevStep} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={nextStep} disabled={!isGrantRequestComplete()}>
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </>
          )}

          {/* Step 4: Supporting Documents */}
          {step === 4 && !submitted && (
            <>
              <CardHeader>
                <CardTitle>Supporting Documents</CardTitle>
                <CardDescription>Please upload the required documents (PDF, DOC, or JPG formats)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="bg-muted/50 p-4 rounded-md mb-6">
                  <h3 className="font-medium mb-2">Required Documents</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                    <li>Business Plan or Project Proposal</li>
                    <li>Financial statements or projections</li>
                    <li>Quotations for equipment/materials (if applicable)</li>
                    <li>Tax Compliance Certificate</li>
                    <li>Business License</li>
                    <li>Copy of valid government-issued ID</li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-md p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <h3 className="font-medium text-sm mb-1">Business Plan*</h3>
                    <p className="text-xs text-muted-foreground mb-2">PDF or DOC, max 10MB</p>
                    <Button variant="outline" size="sm" className="w-full">Upload File</Button>
                  </div>

                  <div className="border rounded-md p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <h3 className="font-medium text-sm mb-1">Financial Statements*</h3>
                    <p className="text-xs text-muted-foreground mb-2">PDF, DOC, or XLS, max 10MB</p>
                    <Button variant="outline" size="sm" className="w-full">Upload File</Button>
                  </div>

                  <div className="border rounded-md p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <h3 className="font-medium text-sm mb-1">Quotations*</h3>
                    <p className="text-xs text-muted-foreground mb-2">PDF or JPG, max 10MB</p>
                    <Button variant="outline" size="sm" className="w-full">Upload File</Button>
                  </div>

                  <div className="border rounded-md p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <h3 className="font-medium text-sm mb-1">Tax Compliance Certificate*</h3>
                    <p className="text-xs text-muted-foreground mb-2">PDF or JPG, max 5MB</p>
                    <Button variant="outline" size="sm" className="w-full">Upload File</Button>
                  </div>

                  <div className="border rounded-md p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <h3 className="font-medium text-sm mb-1">Business License*</h3>
                    <p className="text-xs text-muted-foreground mb-2">PDF or JPG, max 5MB</p>
                    <Button variant="outline" size="sm" className="w-full">Upload File</Button>
                  </div>

                  <div className="border rounded-md p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <h3 className="font-medium text-sm mb-1">Government ID*</h3>
                    <p className="text-xs text-muted-foreground mb-2">PDF or JPG, max 5MB</p>
                    <Button variant="outline" size="sm" className="w-full">Upload File</Button>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <input
                      type="checkbox"
                      id="terms"
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label htmlFor="terms" className="text-sm">
                      I certify that all information provided is true and correct. I understand that providing false information may result in rejection or disqualification.
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="consent"
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label htmlFor="consent" className="text-sm">
                      I consent to BAIC contacting me regarding this application and processing my personal information in accordance with the <Link href="/policies/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
                    </label>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="flex gap-3">
                  <Button onClick={prevStep} variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  <Button variant="outline">
                    <Save className="mr-2 h-4 w-4" /> Save Draft
                  </Button>
                </div>
                <Button onClick={submitApplication}>
                  Submit Application
                </Button>
              </CardFooter>
            </>
          )}

          {/* Confirmation Step */}
          {step === 5 && (
            <>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 p-3 rounded-full w-16 h-16 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Application Submitted!</CardTitle>
                <CardDescription>Your grant application has been successfully received</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="bg-muted/30 p-6 rounded-lg mb-6">
                  <p className="text-sm mb-2">Your Application ID</p>
                  <div className="text-2xl font-bold mb-1">{applicationId}</div>
                  <p className="text-xs text-muted-foreground">Please save this ID for your records</p>
                </div>

                <div className="space-y-4">
                  <p>We have sent a confirmation email to <strong>{formData.email}</strong> with your application details.</p>

                  <div className="text-sm space-y-2">
                    <p className="font-semibold">What happens next?</p>
                    <ol className="list-decimal pl-5 space-y-1 text-left text-muted-foreground">
                      <li>Our team will review your application within 14 business days</li>
                      <li>You may be contacted for additional information or clarification</li>
                      <li>Applications that pass initial review will be scheduled for committee assessment</li>
                      <li>Final decisions are typically made within 4-6 weeks</li>
                    </ol>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-center gap-4">
                <Button asChild>
                  <Link href="/apply/portal">
                    Track Your Application
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/">
                    Return to Homepage
                  </Link>
                </Button>
              </CardFooter>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
