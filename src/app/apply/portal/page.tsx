"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, FileText, CheckCircle2, Clock, AlertCircle, Bell, Download, Calendar } from "lucide-react";

export default function ApplicationPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data for applications
  const applications = [
    {
      id: "MSME-2025-25143",
      program: "MSME Development Grant",
      submittedDate: "March 15, 2025",
      status: "in-review",
      amount: "$35,000",
      nextStep: "Committee Review",
      lastUpdated: "April 2, 2025",
      documents: [
        { name: "Business Plan", status: "approved" },
        { name: "Financial Statements", status: "approved" },
        { name: "Quotations", status: "approved" },
        { name: "Tax Certificate", status: "pending" }
      ],
      timeline: [
        { date: "March 15, 2025", event: "Application Submitted", complete: true },
        { date: "March 22, 2025", event: "Initial Review Completed", complete: true },
        { date: "April 5, 2025", event: "Advisory Meeting", complete: false },
        { date: "April 19, 2025", event: "Committee Decision", complete: false },
        { date: "May 3, 2025", event: "Disbursement (if approved)", complete: false }
      ],
      messages: [
        { date: "March 22, 2025", message: "Your application has passed initial review. Please schedule your advisory meeting.", read: true },
        { date: "April 1, 2025", message: "Please provide an updated tax compliance certificate. Your current certificate has expired.", read: false }
      ]
    },
    {
      id: "FARM-2025-19876",
      program: "Agricultural Input Assistance",
      submittedDate: "February 20, 2025",
      status: "approved",
      amount: "$12,500",
      nextStep: "Disbursement Processing",
      lastUpdated: "March 25, 2025",
      documents: [
        { name: "Farm Registration", status: "approved" },
        { name: "Land Deed/Lease", status: "approved" },
        { name: "Input Requirements", status: "approved" },
        { name: "Tax Certificate", status: "approved" }
      ],
      timeline: [
        { date: "February 20, 2025", event: "Application Submitted", complete: true },
        { date: "February 28, 2025", event: "Initial Review Completed", complete: true },
        { date: "March 10, 2025", event: "Site Visit Conducted", complete: true },
        { date: "March 25, 2025", event: "Application Approved", complete: true },
        { date: "April 10, 2025", event: "Disbursement", complete: false }
      ],
      messages: [
        { date: "February 28, 2025", message: "Your application has passed initial review. A site visit will be scheduled.", read: true },
        { date: "March 25, 2025", message: "Congratulations! Your application has been approved. Disbursement will be processed within 14 business days.", read: true }
      ]
    },
    {
      id: "SPACE-2025-34211",
      program: "Industrial Park Space Lease",
      submittedDate: "March 5, 2025",
      status: "pending-info",
      amount: "N/A",
      nextStep: "Additional Information Required",
      lastUpdated: "March 30, 2025",
      documents: [
        { name: "Business Registration", status: "approved" },
        { name: "Business Plan", status: "approved" },
        { name: "Financial Statements", status: "pending" },
        { name: "Environmental Impact", status: "missing" }
      ],
      timeline: [
        { date: "March 5, 2025", event: "Application Submitted", complete: true },
        { date: "March 18, 2025", event: "Initial Review Completed", complete: true },
        { date: "March 30, 2025", event: "Additional Info Requested", complete: true },
        { date: "Pending", event: "Site Inspection", complete: false },
        { date: "Pending", event: "Final Decision", complete: false }
      ],
      messages: [
        { date: "March 30, 2025", message: "Please provide your environmental impact assessment and updated financial statements before proceeding with your application.", read: false }
      ]
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-review':
        return <Badge variant="secondary" className="flex gap-1 items-center"><Clock className="h-3 w-3" /> In Review</Badge>;
      case 'approved':
        return <Badge variant="default" className="bg-green-600 flex gap-1 items-center"><CheckCircle2 className="h-3 w-3" /> Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive" className="flex gap-1 items-center"><AlertCircle className="h-3 w-3" /> Rejected</Badge>;
      case 'pending-info':
        return <Badge variant="outline" className="text-amber-600 border-amber-600 flex gap-1 items-center"><AlertCircle className="h-3 w-3" /> Action Required</Badge>;
      default:
        return <Badge variant="outline">Submitted</Badge>;
    }
  };

  const getDocumentStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-amber-600" />;
      case 'missing':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  // Filter applications based on search term
  const filteredApplications = applications.filter(app =>
    app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.program.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Mock login functionality
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would validate credentials against a backend
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {!isLoggedIn ? (
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-2 text-center">Application Portal</h1>
          <p className="text-center text-muted-foreground mb-8">Sign in to track your applications and access BAIC services</p>

          <Card>
            <CardHeader>
              <CardTitle>Sign In</CardTitle>
              <CardDescription>Enter your credentials to access your account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email Address</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="password" className="block text-sm font-medium">Password</label>
                    <Link href="/apply/portal/forgot-password" className="text-xs text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">Sign In</Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <div className="text-center w-full text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link href="/apply/portal/register" className="text-primary hover:underline font-medium">
                  Create one
                </Link>
              </div>
              <div className="text-center w-full">
                <Button asChild variant="outline" size="sm">
                  <Link href="/apply/portal/track-without-account">
                    Track Application Without Account
                  </Link>
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      ) : (
        <div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">My Applications</h1>
              <p className="text-muted-foreground">Track and manage your BAIC program applications</p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="outline">
                <Link href="/apply/eligibility">
                  Check Eligibility
                </Link>
              </Button>
              <Button asChild>
                <Link href="/apply">
                  Apply for New Program
                </Link>
              </Button>
            </div>
          </div>

          <Tabs defaultValue="applications">
            <div className="flex justify-between items-center mb-6">
              <TabsList>
                <TabsTrigger value="applications" className="relative">
                  Applications
                  <span className="ml-1 text-xs bg-primary text-primary-foreground rounded-full px-2 py-0.5">
                    {applications.length}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="messages" className="relative">
                  Messages
                  <span className="ml-1 text-xs bg-primary text-primary-foreground rounded-full px-2 py-0.5">
                    {applications.reduce((acc, app) => acc + app.messages.filter(m => !m.read).length, 0)}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="profile">My Profile</TabsTrigger>
              </TabsList>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search applications..."
                  className="pl-9 w-[250px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <TabsContent value="applications" className="space-y-6">
              {filteredApplications.length > 0 ? (
                filteredApplications.map((application) => (
                  <Card key={application.id} className="overflow-hidden">
                    <CardHeader className="bg-muted/20 pb-3">
                      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                          <div className="font-mono text-sm font-medium">{application.id}</div>
                          <div className="text-lg font-semibold">{application.program}</div>
                        </div>
                        {getStatusBadge(application.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Submitted Date</div>
                          <div className="font-medium">{application.submittedDate}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Amount Requested</div>
                          <div className="font-medium">{application.amount}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Last Updated</div>
                          <div className="font-medium">{application.lastUpdated}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Next Step</div>
                          <div className="font-medium">{application.nextStep}</div>
                        </div>
                      </div>

                      <h3 className="font-medium mb-3">Application Timeline</h3>
                      <div className="relative border-l-2 border-muted ml-1.5 space-y-4 mb-6 pb-1">
                        {application.timeline.map((item, idx) => (
                          <div key={idx} className="relative pl-6">
                            <div className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full ${item.complete ? 'bg-primary' : 'bg-muted'}`}></div>
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                              <div className="font-medium">{item.event}</div>
                              <div className="text-sm text-muted-foreground">{item.date}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {application.status === 'pending-info' && (
                        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6">
                          <div className="flex gap-2 items-start">
                            <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-amber-800">Action Required</p>
                              <p className="text-amber-700 text-sm">Additional information or documents are needed to proceed with your application.</p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h3 className="font-medium mb-3">Documents</h3>
                          <div className="space-y-2">
                            {application.documents.map((doc, idx) => (
                              <div key={idx} className="flex justify-between items-center p-2 bg-muted/10 rounded-md">
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-muted-foreground" />
                                  <span>{doc.name}</span>
                                </div>
                                {getDocumentStatusIcon(doc.status)}
                              </div>
                            ))}
                          </div>

                          {application.documents.some(doc => doc.status === 'missing') && (
                            <Button asChild size="sm" className="mt-3">
                              <Link href={`/apply/portal/upload/${application.id}`}>
                                Upload Missing Documents
                              </Link>
                            </Button>
                          )}
                        </div>

                        <div>
                          <h3 className="font-medium mb-3">Recent Messages</h3>
                          {application.messages.length > 0 ? (
                            <div className="space-y-3">
                              {application.messages.slice(0, 2).map((msg, idx) => (
                                <div key={idx} className={`p-3 border rounded-md ${!msg.read ? 'bg-primary/5 border-primary/20' : ''}`}>
                                  <div className="flex justify-between items-start mb-1">
                                    <div className="flex items-center gap-2">
                                      {!msg.read && (
                                        <Badge variant="secondary" className="h-2 w-2 p-0 rounded-full bg-primary" />
                                      )}
                                      <span className="text-sm text-muted-foreground">{msg.date}</span>
                                    </div>
                                  </div>
                                  <p className="text-sm">{msg.message}</p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground">No messages yet.</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="bg-muted/10 flex justify-between">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/apply/portal/details/${application.id}`}>
                          View Full Details
                        </Link>
                      </Button>

                      {application.status === 'approved' && (
                        <Button asChild size="sm">
                          <Link href={`/apply/portal/documents/${application.id}/approval-letter`}>
                            <Download className="mr-2 h-4 w-4" /> Download Approval Letter
                          </Link>
                        </Button>
                      )}

                      {application.status === 'in-review' && application.nextStep === 'Committee Review' && (
                        <Button asChild size="sm">
                          <Link href={`/apply/portal/schedule/${application.id}`}>
                            <Calendar className="mr-2 h-4 w-4" /> Schedule Advisory Meeting
                          </Link>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                  <h3 className="text-lg font-medium mb-1">No Applications Found</h3>
                  <p className="text-muted-foreground mb-6">
                    {searchTerm ? `No applications match "${searchTerm}"` : "You haven't submitted any applications yet"}
                  </p>
                  <Button asChild>
                    <Link href="/apply/eligibility">
                      Start New Application
                    </Link>
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="messages">
              <Card>
                <CardHeader>
                  <CardTitle>Messages</CardTitle>
                  <CardDescription>Communications regarding your applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {applications
                      .flatMap(app => app.messages.map(msg => ({
                        ...msg,
                        applicationId: app.id,
                        program: app.program,
                      })))
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((message, idx) => (
                        <div key={idx} className={`p-4 border rounded-md ${!message.read ? 'bg-primary/5 border-primary/20' : ''}`}>
                          <div className="flex flex-wrap justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                              {!message.read && (
                                <span className="flex h-2 w-2 rounded-full bg-primary"></span>
                              )}
                              <span className="font-medium">{message.program}</span>
                              <span className="text-sm text-muted-foreground">({message.applicationId})</span>
                            </div>
                            <span className="text-sm text-muted-foreground">{message.date}</span>
                          </div>
                          <p className="mb-3">{message.message}</p>
                          <div className="flex justify-end">
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/apply/portal/details/${message.applicationId}`}>
                                View Application
                              </Link>
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents">
              <Card>
                <CardHeader>
                  <CardTitle>My Documents</CardTitle>
                  <CardDescription>Access and manage your application documents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {applications.map((app) => (
                      <div key={app.id} className="border rounded-md overflow-hidden">
                        <div className="bg-muted/30 p-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className="font-medium">{app.program}</h3>
                              <div className="text-sm text-muted-foreground">{app.id}</div>
                            </div>
                            {getStatusBadge(app.status)}
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="space-y-2">
                            {app.documents.map((doc, idx) => (
                              <div key={idx} className="flex justify-between items-center p-3 bg-muted/10 rounded-md">
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-muted-foreground" />
                                  <span>{doc.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center">
                                    {getDocumentStatusIcon(doc.status)}
                                    <span className="text-sm ml-1 capitalize text-muted-foreground">
                                      {doc.status}
                                    </span>
                                  </div>
                                  {doc.status !== 'missing' && (
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>

                          {app.documents.some(doc => doc.status === 'missing') && (
                            <div className="mt-4">
                              <Button asChild size="sm">
                                <Link href={`/apply/portal/upload/${app.id}`}>
                                  Upload Missing Documents
                                </Link>
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {applications.length === 0 && (
                      <div className="text-center py-12">
                        <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                        <h3 className="text-lg font-medium mb-1">No Documents Found</h3>
                        <p className="text-muted-foreground mb-6">
                          You haven't uploaded any documents yet
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>My Profile</CardTitle>
                  <CardDescription>Manage your personal information and preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6">
                    <div>
                      <h3 className="font-medium mb-4">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="fullName" className="block text-sm font-medium mb-1">Full Name</label>
                          <Input id="fullName" defaultValue="John Doe" />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-medium mb-1">Email Address</label>
                          <Input id="email" defaultValue="john.doe@example.com" />
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone Number</label>
                          <Input id="phone" defaultValue="(242) 555-1234" />
                        </div>

                        <div>
                          <label htmlFor="address" className="block text-sm font-medium mb-1">Address</label>
                          <Input id="address" defaultValue="P.O. Box N-1234, Nassau, Bahamas" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-4">Notification Preferences</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="emailNotif"
                            defaultChecked
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <label htmlFor="emailNotif" className="text-sm">
                            Email notifications for application updates
                          </label>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="smsNotif"
                            defaultChecked
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <label htmlFor="smsNotif" className="text-sm">
                            SMS notifications for urgent communications
                          </label>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="marketingNotif"
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <label htmlFor="marketingNotif" className="text-sm">
                            Updates on new programs, events, and training opportunities
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium mb-4">Security</h3>
                      <Button variant="outline">Change Password</Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button>Save Changes</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
