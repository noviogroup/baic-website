import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">BAIC</h3>
            <p className="text-sm opacity-90 mb-4">
              Growing. Partnering. Empowering.
            </p>
            <p className="text-sm opacity-80">
              Stimulating and encouraging the creation, expansion and promotion of small and medium-sized Bahamian businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/programs" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                  Programs & Services
                </Link>
              </li>
              <li>
                <Link href="/apply" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                  Apply Now
                </Link>
              </li>
              <li>
                <Link href="/directory" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                  Producer Directory
                </Link>
              </li>
              <li>
                <Link href="/training" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                  Training & Events
                </Link>
              </li>
              <li>
                <Link href="/resources/market-reports" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                  Market Reports
                </Link>
              </li>
              <li>
                <Link href="/about/contact" className="opacity-80 hover:opacity-100 hover:text-primary transition-all">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Main Office */}
          <div>
            <h4 className="font-semibold mb-4">Nassau Office</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="opacity-80">
                  Old Trail Road<br />
                  P.O. Box N4940<br />
                  Nassau, Bahamas
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+1242-396-3725" className="opacity-80 hover:opacity-100">
                  396-3725/6
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:publicrelations@baic.gov.bs" className="opacity-80 hover:opacity-100 break-all">
                  publicrelations@baic.gov.bs
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Stay Updated</h4>
            <p className="text-sm opacity-80 mb-4">
              Subscribe to our newsletter for updates on programs, grants, and events.
            </p>
            <form className="space-y-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="w-full" variant="default">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Island Offices */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <h4 className="font-semibold mb-4">Island Offices</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 text-sm">
            <div>
              <div className="font-semibold mb-1">Freeport</div>
              <div className="opacity-80">Tel: 352-1888</div>
              <div className="opacity-80 text-xs">freeport@baic.gov.bs</div>
            </div>
            <div>
              <div className="font-semibold mb-1">Abaco</div>
              <div className="opacity-80">Tel: 699-1118</div>
              <div className="opacity-80 text-xs">abaco@baic.gov.bs</div>
            </div>
            <div>
              <div className="font-semibold mb-1">Exuma</div>
              <div className="opacity-80">Tel: 336-3403</div>
              <div className="opacity-80 text-xs">exuma@baic.gov.bs</div>
            </div>
            <div>
              <div className="font-semibold mb-1">Eleuthera</div>
              <div className="opacity-80">Tel: 335-0416</div>
              <div className="opacity-80 text-xs">eleuthera@baic.gov.bs</div>
            </div>
            <div>
              <div className="font-semibold mb-1">Andros</div>
              <div className="opacity-80">Tel: 329-2833</div>
              <div className="opacity-80 text-xs">andros@baic.gov.bs</div>
            </div>
            <div>
              <div className="font-semibold mb-1">Hours</div>
              <div className="opacity-80">Monday - Friday</div>
              <div className="opacity-80">9:00 AM - 5:00 PM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="opacity-80">
              © {new Date().getFullYear()} Bahamian Agricultural & Industrial Corporation. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link href="/policies/privacy" className="opacity-80 hover:opacity-100">
                Privacy Policy
              </Link>
              <Link href="/policies/terms" className="opacity-80 hover:opacity-100">
                Terms of Service
              </Link>
              <Link href="/policies/accessibility" className="opacity-80 hover:opacity-100">
                Accessibility
              </Link>
              <Link href="/policies/foi" className="opacity-80 hover:opacity-100">
                FOI
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
