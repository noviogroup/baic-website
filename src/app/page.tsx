import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sprout, Building2, GraduationCap, MapPin, TrendingUp, FileText, Users, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2djhoOHYtOGgtOHptMCAxNnY4aDh2LThoLTh6bTE2LTE2djhoOHYtOGgtOHptMCAxNnY4aDh2LThoLTh6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              Celebrating 40 Years of Excellence
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Growing. Partnering. Empowering.
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Your one-stop shop for business development, agricultural support, and entrepreneurial advancement in The Bahamas.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="secondary" className="text-lg">
                <Link href="/apply">
                  Apply for Programs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg border-white text-white hover:bg-white hover:text-primary">
                <Link href="/programs">
                  Explore Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-primary">
              <CardHeader>
                <Sprout className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Farmer Support</CardTitle>
                <CardDescription>
                  Register, apply for inputs, access equipment and training
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="px-0">
                  <Link href="/programs/farmer-support">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-secondary">
              <CardHeader>
                <Building2 className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>MSME Support</CardTitle>
                <CardDescription>
                  Access grants, loans, advisory services, and export support
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="px-0">
                  <Link href="/programs/msme-support">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-primary">
              <CardHeader>
                <MapPin className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Industrial Parks</CardTitle>
                <CardDescription>
                  Find available spaces and apply for land or buildings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="px-0">
                  <Link href="/programs/industrial-parks">
                    View Locations <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-secondary">
              <CardHeader>
                <GraduationCap className="h-10 w-10 text-secondary mb-2" />
                <CardTitle>Training & Events</CardTitle>
                <CardDescription>
                  Browse upcoming workshops, seminars, and training programs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="px-0">
                  <Link href="/training">
                    View Calendar <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Most requested programs and services for Bahamian entrepreneurs and farmers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Grant Applications</h3>
                <p className="text-muted-foreground mb-3">
                  Apply for business grants and financing to grow your enterprise
                </p>
                <Link href="/apply/grants" className="text-primary hover:underline inline-flex items-center">
                  Apply Now <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Farmer Registration</h3>
                <p className="text-muted-foreground mb-3">
                  Register as a farmer to access support programs and benefits
                </p>
                <Link href="/apply/farmer-registration" className="text-primary hover:underline inline-flex items-center">
                  Register <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Space Lease</h3>
                <p className="text-muted-foreground mb-3">
                  Lease land or buildings in our industrial parks
                </p>
                <Link href="/apply/industrial-space" className="text-primary hover:underline inline-flex items-center">
                  View Availability <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Market Reports</h3>
                <p className="text-muted-foreground mb-3">
                  Access current market prices and agricultural data
                </p>
                <Link href="/resources/market-reports" className="text-primary hover:underline inline-flex items-center">
                  View Reports <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Business Advisory</h3>
                <p className="text-muted-foreground mb-3">
                  Get expert guidance on business planning and strategy
                </p>
                <Link href="/programs/msme-support/advisory" className="text-primary hover:underline inline-flex items-center">
                  Book Session <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Track Application</h3>
                <p className="text-muted-foreground mb-3">
                  Check the status of your applications online
                </p>
                <Link href="/apply/portal" className="text-primary hover:underline inline-flex items-center">
                  Sign In <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">40+</div>
              <div className="text-sm md:text-base opacity-90">Years of Service</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">6</div>
              <div className="text-sm md:text-base opacity-90">Island Offices</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">1,500+</div>
              <div className="text-sm md:text-base opacity-90">Businesses Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">$5M+</div>
              <div className="text-sm md:text-base opacity-90">Grants Distributed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mandate & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mandate</h2>
              <div className="w-20 h-1 bg-primary mx-auto"></div>
            </div>
            <p className="text-lg text-center mb-8 leading-relaxed">
              The Bahamian Agricultural & Industrial Corporation (BAIC) is mandated to <strong className="text-primary">stimulate and encourage the creation, expansion and promotion of small and medium-sized Bahamian businesses</strong>, and to assist them in developing profitable opportunities for domestic and international trade.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Research & Feasibility</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Comprehensive studies and analysis to validate business opportunities
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Land & Infrastructure</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Industrial parks and spaces at concessionary rates
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Funding & Markets</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Access to financing and buyer markets locally and abroad
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Team */}
      <section className="py-16 bg-zinc-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
            <div className="lg:col-span-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Executive Members</h2>
            </div>
            <div className="lg:col-span-3 border-l border-green-600 pl-8">
              <p className="text-gray-300">
                These are The Minister, The Executive Chairman, and the General Manager of
                The Bahamas Agricultural and Industrial Corporation. Listed below are their
                name and profiles.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {/* Executive 1 */}
            <div className="bg-zinc-100 p-6 rounded-sm text-zinc-800">
              <div className="mb-6">
                <img
                  src="https://i0.wp.com/baic.gov.bs/wp-content/uploads/2024/04/hon-jomo-campb-800x800-1.jpg?w=800&ssl=1"
                  alt="Hon. Jomo Campbell, M.P."
                  className="w-full h-auto rounded-sm"
                />
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 uppercase tracking-wider mb-1">
                  MINISTER OF AGRICULTURE &
                  <br />MARINE RESOURCES
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 mb-3">
                  Hon. Jomo Campbell, M.P.
                </h3>
                <p className="text-sm text-zinc-600 mb-4">
                  Four years after having graduated with a degree in Marketing and Economics,
                  Jomo Campbell changed course and decided to study law. He later graduated with an...
                </p>
                <Button variant="default" className="bg-green-700 hover:bg-green-800">
                  LEARN MORE
                </Button>
              </div>
            </div>

            {/* Executive 2 */}
            <div className="bg-zinc-100 p-6 rounded-sm text-zinc-800">
              <div className="mb-6">
                <img
                  src="https://i0.wp.com/baic.gov.bs/wp-content/uploads/2024/10/darron-pickstock-800x800-1.jpg?w=800&ssl=1"
                  alt="Hon. Darron Pickstock, Senator"
                  className="w-full h-auto rounded-sm"
                />
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 uppercase tracking-wider mb-1">
                  EXECUTIVE CHAIRMAN, BAIC
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 mb-3">
                  Hon. Darron Pickstock, Senator
                </h3>
                <p className="text-sm text-zinc-600 mb-4">
                  Senator Hon Darron Pickstock is the new executive chairman of the Bahamas
                  Agricultural and Industrial Corporation.
                </p>
                <Button variant="default" className="bg-green-700 hover:bg-green-800">
                  LEARN MORE
                </Button>
              </div>
            </div>

            {/* Executive 3 */}
            <div className="bg-zinc-100 p-6 rounded-sm text-zinc-800">
              <div className="mb-6">
                <img
                  src="https://i0.wp.com/baic.gov.bs/wp-content/uploads/2022/02/gm-troy-sampson-2.png?w=800&ssl=1"
                  alt="Mr. Troy Sampson"
                  className="w-full h-auto rounded-sm"
                />
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 uppercase tracking-wider mb-1">
                  GENERAL MANAGER, BAIC
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 mb-3">
                  Mr. Troy Sampson
                </h3>
                <p className="text-sm text-zinc-600 mb-4">
                  Mr. Troy Sampson is the General Manager of The Bahamas Agricultural
                  and Industrial Corporation. Previous The General Manager of BAIC, he has been
                  reinstated.
                </p>
                <Button variant="default" className="bg-green-700 hover:bg-green-800">
                  LEARN MORE
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="default" className="bg-green-700 hover:bg-green-800">
              LEARN MORE
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Whether you're a farmer, manufacturer, artisan, or entrepreneur, BAIC is here to support your growth.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/apply/eligibility">
                Check Your Eligibility
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/about/contact">
                Contact an Office
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Latest Updates</h2>
              <p className="text-muted-foreground">News, announcements, and success stories</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/news">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2">News</Badge>
                <CardTitle className="text-lg">New Grant Program Launched</CardTitle>
                <CardDescription>March 15, 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  BAIC announces $2M in new funding for agricultural entrepreneurs...
                </p>
                <Link href="/news/grant-program-2025" className="text-primary hover:underline inline-flex items-center">
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2" variant="secondary">Success Story</Badge>
                <CardTitle className="text-lg">Local Producer Expands Export</CardTitle>
                <CardDescription>March 10, 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  With BAIC's support, Island Spice Co. now exports to 5 countries...
                </p>
                <Link href="/news/island-spice-success" className="text-primary hover:underline inline-flex items-center">
                  Read More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2">Event</Badge>
                <CardTitle className="text-lg">Upcoming Agri-Business Workshop</CardTitle>
                <CardDescription>April 5, 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Join us for a free workshop on modern farming techniques...
                </p>
                <Link href="/training/agri-business-workshop" className="text-primary hover:underline inline-flex items-center">
                  Register <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
