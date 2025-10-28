"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  Filter,
  Search,
  Briefcase,
  Sprout,
  GraduationCap,
  Store,
  Globe,
  Podcast,
  FileText
} from "lucide-react";

export default function TrainingEvents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIsland, setSelectedIsland] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");

  // Mock data for upcoming events
  const events = [
    {
      id: "event-1",
      title: "Agricultural Best Practices Workshop",
      date: "April 5, 2025",
      time: "9:00 AM - 12:00 PM",
      location: "BAIC Training Center, Nassau",
      island: "new-providence",
      category: "agriculture",
      format: "in-person",
      seats: 25,
      seatsAvailable: 12,
      cost: "Free",
      description: "Learn about modern farming techniques, crop rotation, pest management, and sustainable agriculture practices from industry experts.",
      presenter: "Dr. Michael Johnson, Agricultural Scientist",
      topics: ["Crop Selection", "Soil Management", "Pest Control", "Irrigation Techniques"]
    },
    {
      id: "event-2",
      title: "Business Planning Masterclass",
      date: "April 10, 2025",
      time: "1:00 PM - 4:00 PM",
      location: "Virtual (Zoom)",
      island: "virtual",
      category: "business",
      format: "virtual",
      seats: 50,
      seatsAvailable: 23,
      cost: "Free",
      description: "Comprehensive workshop covering business plan development, financial projections, and strategies for securing funding.",
      presenter: "Sarah Williams, Business Advisor",
      topics: ["Business Plan Structure", "Financial Projections", "Marketing Strategy", "Funding Options"]
    },
    {
      id: "event-3",
      title: "Export Readiness Seminar",
      date: "April 15, 2025",
      time: "10:00 AM - 3:00 PM",
      location: "BAIC Office, Freeport",
      island: "grand-bahama",
      category: "export",
      format: "in-person",
      seats: 30,
      seatsAvailable: 8,
      cost: "$25",
      description: "Learn how to prepare your products for export, navigate international trade regulations, and access global markets.",
      presenter: "James Thompson, Export Development Specialist",
      topics: ["Export Documentation", "International Standards", "Logistics & Shipping", "Pricing for Export"]
    },
    {
      id: "event-4",
      title: "Artisan Craft Marketing Workshop",
      date: "April 18, 2025",
      time: "9:30 AM - 12:30 PM",
      location: "Community Center, Marsh Harbour",
      island: "abaco",
      category: "marketing",
      format: "in-person",
      seats: 20,
      seatsAvailable: 15,
      cost: "Free",
      description: "Marketing strategies for artisans and craft producers, including branding, pricing, and selling through multiple channels.",
      presenter: "Lisa Cooper, Marketing Consultant",
      topics: ["Branding Your Crafts", "Product Photography", "Online Marketplaces", "Pricing Strategy"]
    },
    {
      id: "event-5",
      title: "Food Safety Certification Course",
      date: "April 22-23, 2025",
      time: "9:00 AM - 4:00 PM (2 Days)",
      location: "BAIC Training Center, Nassau",
      island: "new-providence",
      category: "agriculture",
      format: "in-person",
      seats: 15,
      seatsAvailable: 3,
      cost: "$75",
      description: "Comprehensive food safety training leading to certification for food producers and processors.",
      presenter: "Dr. Robert Brown, Food Safety Expert",
      topics: ["HACCP Principles", "Sanitation", "Food Handling", "Regulatory Compliance"]
    },
    {
      id: "event-6",
      title: "Digital Marketing for Small Businesses",
      date: "April 25, 2025",
      time: "6:00 PM - 8:00 PM",
      location: "Virtual (Zoom)",
      island: "virtual",
      category: "marketing",
      format: "virtual",
      seats: 100,
      seatsAvailable: 67,
      cost: "Free",
      description: "Learn how to effectively market your business online using social media, email marketing, and digital advertising.",
      presenter: "David Richards, Digital Marketing Specialist",
      topics: ["Social Media Strategy", "Email Marketing", "Content Creation", "Digital Advertising"]
    },
    {
      id: "event-7",
      title: "Grant Writing Workshop",
      date: "April 28, 2025",
      time: "10:00 AM - 1:00 PM",
      location: "BAIC Office, George Town",
      island: "exuma",
      category: "business",
      format: "in-person",
      seats: 20,
      seatsAvailable: 18,
      cost: "Free",
      description: "Step-by-step guidance on writing successful grant applications for BAIC and other funding programs.",
      presenter: "Michelle Taylor, Grant Specialist",
      topics: ["Grant Research", "Proposal Writing", "Budget Development", "Evaluation Metrics"]
    },
    {
      id: "event-8",
      title: "QuickBooks for Small Businesses",
      date: "May 2, 2025",
      time: "9:00 AM - 4:00 PM",
      location: "BAIC Training Center, Nassau",
      island: "new-providence",
      category: "business",
      format: "in-person",
      seats: 15,
      seatsAvailable: 10,
      cost: "$50",
      description: "Hands-on training for setting up and using QuickBooks for small business accounting and financial management.",
      presenter: "Anthony Wilson, Certified QuickBooks Advisor",
      topics: ["QuickBooks Setup", "Tracking Income/Expenses", "Financial Reports", "Tax Preparation"]
    },
  ];

  // Filter events based on search and filters
  const filteredEvents = events.filter(event => {
    // Search term filter
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.presenter.toLowerCase().includes(searchTerm.toLowerCase());

    // Island filter
    const matchesIsland = selectedIsland === 'all' || event.island === selectedIsland;

    // Category filter
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;

    // Format filter
    const matchesFormat = selectedFormat === 'all' || event.format === selectedFormat;

    return matchesSearch && matchesIsland && matchesCategory && matchesFormat;
  });

  // Helper function to get category icon
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'agriculture':
        return <Sprout className="h-5 w-5" />;
      case 'business':
        return <Briefcase className="h-5 w-5" />;
      case 'marketing':
        return <Store className="h-5 w-5" />;
      case 'export':
        return <Globe className="h-5 w-5" />;
      default:
        return <GraduationCap className="h-5 w-5" />;
    }
  };

  // Helper function to format category name
  const formatCategory = (category: string) => {
    const categoryMap: Record<string, string> = {
      'agriculture': 'Agriculture & Farming',
      'business': 'Business Development',
      'marketing': 'Marketing & Sales',
      'export': 'Export & Trade'
    };
    return categoryMap[category] || category;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Training & Events Calendar</h1>
        <p className="text-muted-foreground mb-8">Browse and register for upcoming workshops, seminars, and training programs</p>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/4">
            <div className="bg-muted/20 rounded-lg p-5 sticky top-20">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <Filter className="h-4 w-4" /> Filters
              </h2>

              <div className="space-y-6">
                <div>
                  <label htmlFor="search" className="block text-sm font-medium mb-1">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search events..."
                      className="pl-9"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Island</label>
                  <select
                    className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-9"
                    value={selectedIsland}
                    onChange={(e) => setSelectedIsland(e.target.value)}
                  >
                    <option value="all">All Islands</option>
                    <option value="new-providence">New Providence</option>
                    <option value="grand-bahama">Grand Bahama</option>
                    <option value="abaco">Abaco</option>
                    <option value="andros">Andros</option>
                    <option value="eleuthera">Eleuthera</option>
                    <option value="exuma">Exuma</option>
                    <option value="virtual">Virtual/Online</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-9"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    <option value="agriculture">Agriculture & Farming</option>
                    <option value="business">Business Development</option>
                    <option value="marketing">Marketing & Sales</option>
                    <option value="export">Export & Trade</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Format</label>
                  <select
                    className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-9"
                    value={selectedFormat}
                    onChange={(e) => setSelectedFormat(e.target.value)}
                  >
                    <option value="all">All Formats</option>
                    <option value="in-person">In-Person</option>
                    <option value="virtual">Virtual</option>
                  </select>
                </div>

                <div>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedIsland("all");
                      setSelectedCategory("all");
                      setSelectedFormat("all");
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-3/4">
            <Tabs defaultValue="upcoming">
              <TabsList>
                <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
                <TabsTrigger value="recorded">Recorded Sessions</TabsTrigger>
                <TabsTrigger value="materials">Training Materials</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-6 mt-6">
                {filteredEvents.length > 0 ? (
                  filteredEvents.map((event) => (
                    <Card key={event.id} className="overflow-hidden">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <Badge variant="outline" className="mb-2 flex items-center gap-1 w-fit">
                              {getCategoryIcon(event.category)}
                              <span>{formatCategory(event.category)}</span>
                            </Badge>
                            <CardTitle>{event.title}</CardTitle>
                            <CardDescription>{event.presenter}</CardDescription>
                          </div>
                          <Badge variant={event.format === 'in-person' ? 'default' : 'secondary'}>
                            {event.format === 'in-person' ? 'In-Person' : 'Virtual'}
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4">{event.description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm mb-4">
                          {event.topics.map((topic, idx) => (
                            <div key={idx} className="bg-muted/30 px-3 py-1.5 rounded-md text-center">
                              {topic}
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>
                              {event.seatsAvailable} of {event.seats} seats available
                            </span>
                          </div>
                          <div>
                            <span className="font-medium">{event.cost}</span>
                          </div>
                        </div>
                      </CardContent>

                      <CardFooter className="bg-muted/10">
                        <div className="w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                          <div className="text-sm text-muted-foreground">
                            {event.seatsAvailable <= 3 && event.seatsAvailable > 0 ? (
                              <span className="text-amber-600">Only {event.seatsAvailable} {event.seatsAvailable === 1 ? 'spot' : 'spots'} remaining!</span>
                            ) : event.seatsAvailable === 0 ? (
                              <span className="text-destructive">Fully booked - join waitlist</span>
                            ) : null}
                          </div>
                          <div className="flex gap-3">
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/training/${event.id}`}>
                                View Details
                              </Link>
                            </Button>
                            <Button asChild size="sm">
                              <Link href={`/training/${event.id}/register`}>
                                {event.seatsAvailable > 0 ? 'Register Now' : 'Join Waitlist'}
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </CardFooter>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12 bg-muted/20 rounded-lg">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <h3 className="text-lg font-medium mb-1">No Events Found</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      {searchTerm || selectedIsland !== 'all' || selectedCategory !== 'all' || selectedFormat !== 'all'
                        ? "No events match your current filters. Try adjusting your search criteria."
                        : "There are no upcoming events scheduled at this time. Please check back later."}
                    </p>
                    {(searchTerm || selectedIsland !== 'all' || selectedCategory !== 'all' || selectedFormat !== 'all') && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSearchTerm("");
                          setSelectedIsland("all");
                          setSelectedCategory("all");
                          setSelectedFormat("all");
                        }}
                      >
                        Clear Filters
                      </Button>
                    )}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="recorded" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-3">
                      <Badge variant="outline" className="mb-2 w-fit">Agricultural Techniques</Badge>
                      <CardTitle className="text-lg">Modern Irrigation Systems</CardTitle>
                      <CardDescription>Recorded March 10, 2025</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-1">
                      <div className="aspect-video bg-muted/50 rounded-md flex items-center justify-center mb-3">
                        <Podcast className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Comprehensive overview of modern irrigation systems for Bahamian farmers, including drip irrigation, sprinklers, and water conservation techniques.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild size="sm">
                        <Link href="/training/recordings/irrigation-systems">
                          Watch Recording
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <Badge variant="outline" className="mb-2 w-fit">Business Planning</Badge>
                      <CardTitle className="text-lg">Financial Projections Workshop</CardTitle>
                      <CardDescription>Recorded February 15, 2025</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-1">
                      <div className="aspect-video bg-muted/50 rounded-md flex items-center justify-center mb-3">
                        <Podcast className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Step-by-step guide to creating realistic financial projections for your business plan, including cash flow, income statements, and balance sheets.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild size="sm">
                        <Link href="/training/recordings/financial-projections">
                          Watch Recording
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <Badge variant="outline" className="mb-2 w-fit">Export Development</Badge>
                      <CardTitle className="text-lg">Export Documentation Masterclass</CardTitle>
                      <CardDescription>Recorded January 20, 2025</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-1">
                      <div className="aspect-video bg-muted/50 rounded-md flex items-center justify-center mb-3">
                        <Podcast className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Complete guide to export documentation requirements, including commercial invoices, certificates of origin, shipping documents, and customs forms.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild size="sm">
                        <Link href="/training/recordings/export-documentation">
                          Watch Recording
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <Badge variant="outline" className="mb-2 w-fit">Marketing</Badge>
                      <CardTitle className="text-lg">Social Media Marketing for Small Businesses</CardTitle>
                      <CardDescription>Recorded January 5, 2025</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-1">
                      <div className="aspect-video bg-muted/50 rounded-md flex items-center justify-center mb-3">
                        <Podcast className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Practical strategies for effective social media marketing on a budget, focusing on content creation, scheduling, and growing your online presence.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild size="sm">
                        <Link href="/training/recordings/social-media-marketing">
                          Watch Recording
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="materials" className="mt-6">
                <div className="space-y-4">
                  <div className="bg-muted/20 p-5 rounded-lg">
                    <h2 className="font-medium mb-4">Business Development Resources</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Business Plan Template (DOCX)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/business-plan-template.docx">
                            Download
                          </Link>
                        </Button>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Financial Projections Spreadsheet (XLSX)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/financial-projections.xlsx">
                            Download
                          </Link>
                        </Button>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Marketing Plan Guide (PDF)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/marketing-plan-guide.pdf">
                            Download
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/20 p-5 rounded-lg">
                    <h2 className="font-medium mb-4">Agricultural Resources</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Crop Planting Calendar (PDF)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/crop-planting-calendar.pdf">
                            Download
                          </Link>
                        </Button>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Pest Management Handbook (PDF)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/pest-management.pdf">
                            Download
                          </Link>
                        </Button>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Irrigation System Guide (PDF)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/irrigation-guide.pdf">
                            Download
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/20 p-5 rounded-lg">
                    <h2 className="font-medium mb-4">Export Development Resources</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Export Documentation Checklist (PDF)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/export-checklist.pdf">
                            Download
                          </Link>
                        </Button>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>International Market Research Guide (PDF)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/market-research-guide.pdf">
                            Download
                          </Link>
                        </Button>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-primary" />
                          <span>Export Pricing Calculator (XLSX)</span>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <Link href="/training/materials/export-pricing-calculator.xlsx">
                            Download
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Custom Training Request */}
        <div className="mt-16 bg-primary/10 border border-primary/20 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-3">Need Customized Training?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            BAIC offers customized training sessions for businesses, cooperatives, and community groups. Our experts can tailor programs to your specific needs.
          </p>
          <Button asChild size="lg">
            <Link href="/training/request-custom">
              Request Custom Training
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
