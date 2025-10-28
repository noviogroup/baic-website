import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Calendar, Clock, DollarSign, FileText, FileCheck, HelpCircle } from "lucide-react";

export default function MsmeGrantProgram() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
          <div>
            <Badge className="mb-2">MSME Support</Badge>
            <h1 className="text-3xl font-bold mb-2">MSME Development Grant</h1>
            <p className="text-muted-foreground">Financial assistance for micro, small, and medium enterprises</p>
          </div>
          <Button asChild size="lg" className="md:self-start">
            <Link href="/apply/programs/msme-grant/apply">
              Apply Now
            </Link>
          </Button>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Grant Amount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-semibold">B$1,000 - B$50,000</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Application Deadline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <span className="font-semibold">Open Year-Round</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Processing Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="font-semibold">4-6 Weeks</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Program Overview */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Program Overview</h2>
          <div className="prose max-w-none">
            <p>
              The MSME Development Grant program provides financial support to micro, small, and medium-sized Bahamian businesses for business development, expansion, or enhancement. This grant is designed to assist entrepreneurs in building sustainable enterprises that contribute to the local economy.
            </p>
            <p className="mt-4">
              Funds can be used for various business purposes, including equipment purchases, technology upgrades, marketing initiatives, working capital, training, and other growth-related activities. The grant requires a minimum 25% contribution from the applicant.
            </p>
          </div>
        </div>

        {/* Eligibility */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Eligibility Criteria</h2>
          <div className="bg-muted/30 rounded-lg p-6 space-y-4">
            <p className="font-medium">To qualify for this grant program, applicants must meet the following criteria:</p>

            <ul className="space-y-3 mt-4">
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Be a Bahamian citizen or permanent resident</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Own a registered business in The Bahamas (or be in the process of registering)</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Business must qualify as a micro, small, or medium enterprise (fewer than 50 employees)</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Have a clear business plan or project proposal</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Demonstrate the potential for growth, job creation, or positive economic impact</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Commit to providing at least 25% of the total project cost</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Have no outstanding government debt or tax compliance issues</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Required Documents */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Required Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <FileText className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Business Plan</h3>
                <p className="text-sm text-muted-foreground">
                  A comprehensive business plan or detailed project proposal outlining goals, strategies, and financial projections
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <FileText className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Financial Statements</h3>
                <p className="text-sm text-muted-foreground">
                  Recent financial statements or projections (for new businesses)
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <FileText className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Quotations</h3>
                <p className="text-sm text-muted-foreground">
                  Price quotes for equipment, materials, or services to be purchased with grant funds
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <FileText className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Registration Documents</h3>
                <p className="text-sm text-muted-foreground">
                  Business registration certificate, business license, and tax compliance certificate
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <FileText className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Proof of Matching Funds</h3>
                <p className="text-sm text-muted-foreground">
                  Evidence of the applicant's 25% contribution (bank statements, commitment letters, etc.)
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <FileText className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Identification</h3>
                <p className="text-sm text-muted-foreground">
                  Copy of valid government-issued ID or passport for all owners/partners
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Application Process */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Application Process</h2>
          <div className="relative border-l-2 border-muted pl-6 ml-3 space-y-8 pb-1">
            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h3 className="text-lg font-medium mb-2">Submit Application</h3>
              <p className="text-muted-foreground">
                Complete the online application form and upload all required documents through the BAIC portal.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h3 className="text-lg font-medium mb-2">Initial Review</h3>
              <p className="text-muted-foreground">
                BAIC staff will review your application to ensure all required information is provided and basic eligibility requirements are met (14 business days).
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h3 className="text-lg font-medium mb-2">Business Advisory Meeting</h3>
              <p className="text-muted-foreground">
                Eligible applicants will be invited for an advisory meeting to discuss their business plan and grant proposal.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h3 className="text-lg font-medium mb-2">Committee Assessment</h3>
              <p className="text-muted-foreground">
                The Grant Review Committee will evaluate qualified applications based on viability, economic impact, innovation, and alignment with national development goals.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h3 className="text-lg font-medium mb-2">Notification of Decision</h3>
              <p className="text-muted-foreground">
                All applicants will be notified of the committee's decision. Successful applicants will receive a grant approval letter with terms and conditions.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1 h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-primary"></div>
              </div>
              <h3 className="text-lg font-medium mb-2">Grant Disbursement</h3>
              <p className="text-muted-foreground">
                Funds are typically disbursed in installments based on project milestones. All recipients must sign a grant agreement before receiving funds.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-muted/30 p-5 rounded-lg">
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span>Is this grant a loan that needs to be repaid?</span>
              </h3>
              <p className="text-muted-foreground">
                No, the MSME Development Grant is not a loan and does not need to be repaid. However, recipients must use the funds as outlined in their approved application and provide progress reports.
              </p>
            </div>

            <div className="bg-muted/30 p-5 rounded-lg">
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span>How long does the application process take?</span>
              </h3>
              <p className="text-muted-foreground">
                The entire process typically takes 4-6 weeks from submission to final decision. Initial review takes approximately 14 business days, followed by advisory meetings and committee review.
              </p>
            </div>

            <div className="bg-muted/30 p-5 rounded-lg">
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span>Can startups apply for this grant?</span>
              </h3>
              <p className="text-muted-foreground">
                Yes, startups can apply. However, they must have a well-developed business plan, be registered (or in the process of registering), and demonstrate the potential for growth and sustainability.
              </p>
            </div>

            <div className="bg-muted/30 p-5 rounded-lg">
              <h3 className="flex items-center gap-2 font-semibold mb-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span>What happens if my application is rejected?</span>
              </h3>
              <p className="text-muted-foreground">
                If your application is not approved, you will receive feedback on the reasons. You can work with our business advisory team to address these issues and reapply in the next cycle (minimum 3-month waiting period).
              </p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-muted/30 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Need Assistance?</h2>
          <p className="mb-4">
            If you have questions about the MSME Development Grant or need help with your application, our team is here to assist you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium mb-1">Contact the MSME Unit</h3>
              <p className="text-sm text-muted-foreground">Phone: (242) 396-3725/6</p>
              <p className="text-sm text-muted-foreground">Email: msme@baic.gov.bs</p>
            </div>
            <div>
              <h3 className="font-medium mb-1">Business Advisory Services</h3>
              <p className="text-sm text-muted-foreground">Schedule a free consultation with our business advisors for guidance on your application.</p>
              <Link href="/programs/msme-support/advisory" className="text-primary hover:underline text-sm">
                Book Appointment →
              </Link>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Apply?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Start your application process today and take the next step in growing your business with BAIC's support.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/apply/programs/msme-grant/apply">
                Apply for MSME Grant
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/apply/eligibility">
                Check Eligibility First
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
