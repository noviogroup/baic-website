"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      {/* Top bar with contact info */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between text-sm">
            <div className="flex flex-wrap gap-4 items-center">
              <a href="tel:+1242-396-3725" className="flex items-center gap-1 hover:opacity-80">
                <Phone className="h-3 w-3" />
                <span>396-3725/6</span>
              </a>
              <a href="mailto:publicrelations@baic.gov.bs" className="flex items-center gap-1 hover:opacity-80">
                <Mail className="h-3 w-3" />
                <span>publicrelations@baic.gov.bs</span>
              </a>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                <span>Mon - Fri: 9:00 AM - 5:00 PM</span>
              </span>
            </div>
            <div className="flex gap-3 items-center">
              <a href="https://facebook.com/MYBAIC" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://twitter.com/mybaic" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="https://instagram.com/mybaic242" target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="https://i0.wp.com/baic.gov.bs/wp-content/uploads/2017/07/logo-lands-392.png?fit=126%2C50&ssl=1"
              alt="BAIC Logo"
              className="h-12 w-auto"
            />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Growing. Partnering. Empowering.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Programs & Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[600px] grid-cols-2">
                    <div>
                      <h4 className="font-semibold mb-2 text-primary">Farmer Support</h4>
                      <ul className="space-y-2 text-sm">
                        <li><Link href="/programs/farmer-support/inputs" className="hover:text-primary">Agricultural Inputs</Link></li>
                        <li><Link href="/programs/farmer-support/extension" className="hover:text-primary">Extension Services</Link></li>
                        <li><Link href="/programs/farmer-support/equipment" className="hover:text-primary">Equipment Access</Link></li>
                        <li><Link href="/programs/farmer-support/training" className="hover:text-primary">Training Programs</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-primary">MSME Support</h4>
                      <ul className="space-y-2 text-sm">
                        <li><Link href="/programs/msme-support/grants" className="hover:text-primary">Grants & Financing</Link></li>
                        <li><Link href="/programs/msme-support/advisory" className="hover:text-primary">Business Advisory</Link></li>
                        <li><Link href="/programs/msme-support/export" className="hover:text-primary">Export Support</Link></li>
                        <li><Link href="/programs/msme-support/industrial-parks" className="hover:text-primary">Industrial Parks</Link></li>
                      </ul>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>How to Apply</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <Link href="/apply/eligibility" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Eligibility Checkers</div>
                      <p className="text-sm text-muted-foreground">Check if you qualify for programs</p>
                    </Link>
                    <Link href="/apply/portal" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Application Portal</div>
                      <p className="text-sm text-muted-foreground">Submit and track applications</p>
                    </Link>
                    <Link href="/apply/forms" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Forms & Fees</div>
                      <p className="text-sm text-muted-foreground">Download forms and view fees</p>
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/training" className="px-4 py-2 hover:text-primary inline-block">
                  Training & Events
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Data & Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <Link href="/resources/market-reports" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Market Reports & Prices</div>
                      <p className="text-sm text-muted-foreground">Current market data</p>
                    </Link>
                    <Link href="/resources/publications" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Publications & Guides</div>
                      <p className="text-sm text-muted-foreground">Download resources</p>
                    </Link>
                    <Link href="/resources/faqs" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">FAQs</div>
                      <p className="text-sm text-muted-foreground">Frequently asked questions</p>
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>About BAIC</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <Link href="/about/mandate" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Mandate & Strategy</div>
                    </Link>
                    <Link href="/about/leadership" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Leadership & Board</div>
                    </Link>
                    <Link href="/about/contact" className="block p-3 rounded-md hover:bg-muted">
                      <div className="font-semibold">Contact & Offices</div>
                    </Link>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/directory" className="px-4 py-2 hover:text-primary inline-block">
                  Directory
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Portal CTA */}
          <div className="hidden lg:flex gap-2">
            <Button asChild variant="outline">
              <Link href="/apply/portal">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/apply">Apply Now</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/programs" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                  Programs & Services
                </Link>
                <Link href="/apply" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                  How to Apply
                </Link>
                <Link href="/training" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                  Training & Events
                </Link>
                <Link href="/resources" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                  Data & Resources
                </Link>
                <Link href="/about" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                  About BAIC
                </Link>
                <Link href="/directory" className="text-lg font-semibold" onClick={() => setIsOpen(false)}>
                  Directory
                </Link>
                <div className="pt-4 border-t flex flex-col gap-2">
                  <Button asChild variant="outline" onClick={() => setIsOpen(false)}>
                    <Link href="/apply/portal">Sign In</Link>
                  </Button>
                  <Button asChild onClick={() => setIsOpen(false)}>
                    <Link href="/apply">Apply Now</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
