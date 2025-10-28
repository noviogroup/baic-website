"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, Check, AlertTriangle } from "lucide-react";

export default function EligibilityChecker() {
  const [step, setStep] = useState(1);
  const [programType, setProgramType] = useState<string | null>(null);
  const [businessType, setBusinessType] = useState<string | null>(null);
  const [businessRegistered, setBusinessRegistered] = useState<boolean | null>(null);
  const [businessAge, setBusinessAge] = useState<string | null>(null);
  const [currentEmployees, setCurrentEmployees] = useState<string | null>(null);
  const [annualRevenue, setAnnualRevenue] = useState<string | null>(null);
  const [farmType, setFarmType] = useState<string | null>(null);
  const [farmSize, setFarmSize] = useState<string | null>(null);
  const [farmLocation, setFarmLocation] = useState<string | null>(null);

  const resetForm = () => {
    setStep(1);
    setProgramType(null);
    setBusinessType(null);
    setBusinessRegistered(null);
    setBusinessAge(null);
    setCurrentEmployees(null);
    setAnnualRevenue(null);
    setFarmType(null);
    setFarmSize(null);
    setFarmLocation(null);
  };

  const isEligibleForMsmeFunding = () => {
    // Logic for MSME funding eligibility
    return businessType &&
           businessRegistered === true &&
           (businessAge === 'established' || businessAge === 'startup') &&
           ['micro', 'small', 'medium'].includes(currentEmployees || '') &&
           ['under50k', '50to250k', '250kto1m'].includes(annualRevenue || '');
  };

  const isEligibleForFarmerSupport = () => {
    // Logic for farmer support eligibility
    return farmType && farmSize && farmLocation;
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  // Determine programs user is eligible for
  const getEligiblePrograms = () => {
    if (programType === 'msme' && isEligibleForMsmeFunding()) {
      return [
        { name: 'MSME Development Grant', match: 95, path: '/apply/programs/msme-grant' },
        { name: 'Business Expansion Loan', match: 90, path: '/apply/programs/expansion-loan' },
        { name: 'Advisory Services Package', match: 100, path: '/apply/programs/advisory-services' }
      ];
    } else if (programType === 'farmer' && isEligibleForFarmerSupport()) {
      return [
        { name: 'Agricultural Input Assistance', match: 100, path: '/apply/programs/input-assistance' },
        { name: 'Farm Equipment Support', match: farmSize === 'medium' || farmSize === 'large' ? 95 : 70, path: '/apply/programs/equipment-support' },
        { name: 'Technical Training Program', match: 100, path: '/apply/programs/technical-training' }
      ];
    }
    return [];
  };

  const eligiblePrograms = getEligiblePrograms();
  const hasEligiblePrograms = eligiblePrograms.length > 0;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/40 px-8 py-12 text-white shadow-xl">
          <div className="absolute inset-0 bg-[url('/images/eligibility-hero.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/40" />
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl font-bold mb-3">Program Eligibility Checker</h1>
            <p className="text-white/90">Answer a few questions to find BAIC programs you're eligible for.</p>
          </div>
        </section>

        <Card>
          <CardHeader>
            {step < 5 && (
              <div className="flex items-center mb-4">
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(step / (programType === 'msme' ? 4 : 4)) * 100}%` }}
                  ></div>
                </div>
                <span className="ml-4 text-sm font-medium">Step {step} of {programType === 'msme' ? 4 : 4}</span>
              </div>
            )}
            <CardTitle>
              {step === 1 && "What type of support are you looking for?"}
              {step === 2 && programType === 'msme' && "Tell us about your business"}
              {step === 2 && programType === 'farmer' && "Tell us about your farm"}
              {step === 3 && programType === 'msme' && "Business details"}
              {step === 3 && programType === 'farmer' && "Farm details"}
              {step === 4 && "Financial information"}
              {step === 5 && (hasEligiblePrograms ? "Programs you're eligible for" : "Program recommendations")}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Select the category that best matches your needs"}
              {step === 2 && programType === 'msme' && "Basic information about your business entity"}
              {step === 2 && programType === 'farmer' && "Basic information about your agricultural operation"}
              {step === 3 && "Please provide more details to help us find the right programs"}
              {step === 4 && "Financial information helps determine program eligibility"}
              {step === 5 && (hasEligiblePrograms
                ? "Based on your answers, you're eligible for these programs"
                : "Based on your answers, you may need additional preparation")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  className={`flex flex-col p-6 border rounded-lg text-left transition-all ${
                    programType === 'msme' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                  }`}
                  onClick={() => {
                    setProgramType('msme');
                    setFarmType(null);
                    setFarmSize(null);
                    setFarmLocation(null);
                  }}
                >
                  <h3 className="text-lg font-semibold mb-2">MSME Support</h3>
                  <p className="text-muted-foreground mb-4">Grants, loans, and advisory services for micro, small, and medium enterprises</p>
                  {programType === 'msme' && <Badge className="self-start">Selected</Badge>}
                </button>
                <button
                  className={`flex flex-col p-6 border rounded-lg text-left transition-all ${
                    programType === 'farmer' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                  }`}
                  onClick={() => {
                    setProgramType('farmer');
                    setBusinessType(null);
                    setBusinessRegistered(null);
                    setBusinessAge(null);
                    setCurrentEmployees(null);
                  }}
                >
                  <h3 className="text-lg font-semibold mb-2">Farmer Support</h3>
                  <p className="text-muted-foreground mb-4">Agricultural inputs, equipment access, technical support, and training</p>
                  {programType === 'farmer' && <Badge className="self-start">Selected</Badge>}
                </button>
              </div>
            )}

            {/* MSME Step 2 */}
            {step === 2 && programType === 'msme' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-medium mb-3">What type of business do you operate?</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['Retail', 'Service', 'Manufacturing', 'Technology', 'Artisan', 'Other'].map(type => (
                      <button
                        key={type}
                        className={`p-3 border rounded-md ${
                          businessType === type.toLowerCase() ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setBusinessType(type.toLowerCase())}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-medium mb-3">Is your business registered?</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      className={`p-3 border rounded-md ${
                        businessRegistered === true ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setBusinessRegistered(true)}
                    >
                      Yes
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        businessRegistered === false ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setBusinessRegistered(false)}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Farmer Step 2 */}
            {step === 2 && programType === 'farmer' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-medium mb-3">What type of farming do you primarily do?</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['Crops', 'Livestock', 'Poultry', 'Aquaculture', 'Mixed', 'Other'].map(type => (
                      <button
                        key={type}
                        className={`p-3 border rounded-md ${
                          farmType === type.toLowerCase() ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setFarmType(type.toLowerCase())}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MSME Step 3 */}
            {step === 3 && programType === 'msme' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-medium mb-3">How long has your business been operating?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button
                      className={`p-3 border rounded-md ${
                        businessAge === 'idea' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setBusinessAge('idea')}
                    >
                      Business idea stage
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        businessAge === 'startup' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setBusinessAge('startup')}
                    >
                      Startup (0-2 years)
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        businessAge === 'established' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setBusinessAge('established')}
                    >
                      Established (2+ years)
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-medium mb-3">How many employees do you currently have?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button
                      className={`p-3 border rounded-md ${
                        currentEmployees === 'micro' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setCurrentEmployees('micro')}
                    >
                      0-5 employees
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        currentEmployees === 'small' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setCurrentEmployees('small')}
                    >
                      6-20 employees
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        currentEmployees === 'medium' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setCurrentEmployees('medium')}
                    >
                      21-50 employees
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Farmer Step 3 */}
            {step === 3 && programType === 'farmer' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-md font-medium mb-3">What is the size of your farm?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <button
                      className={`p-3 border rounded-md ${
                        farmSize === 'small' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setFarmSize('small')}
                    >
                      Small (Under 5 acres)
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        farmSize === 'medium' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setFarmSize('medium')}
                    >
                      Medium (5-20 acres)
                    </button>
                    <button
                      className={`p-3 border rounded-md ${
                        farmSize === 'large' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => setFarmSize('large')}
                    >
                      Large (Over 20 acres)
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-medium mb-3">Where is your farm located?</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['New Providence', 'Grand Bahama', 'Abaco', 'Andros', 'Exuma', 'Eleuthera', 'Other Family Islands'].map(location => (
                      <button
                        key={location}
                        className={`p-3 border rounded-md ${
                          farmLocation === location.toLowerCase().replace(' ', '-')
                            ? 'border-primary bg-primary/5'
                            : 'hover:border-primary/50'
                        }`}
                        onClick={() => setFarmLocation(location.toLowerCase().replace(' ', '-'))}
                      >
                        {location}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 - Financial Information */}
            {step === 4 && (
              <div className="space-y-6">
                {programType === 'msme' && (
                  <div>
                    <h3 className="text-md font-medium mb-3">What is your annual business revenue?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === 'under50k' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('under50k')}
                      >
                        Under $50,000
                      </button>
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === '50to250k' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('50to250k')}
                      >
                        $50,000 - $250,000
                      </button>
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === '250kto1m' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('250kto1m')}
                      >
                        $250,000 - $1 million
                      </button>
                    </div>
                  </div>
                )}

                {programType === 'farmer' && (
                  <div>
                    <h3 className="text-md font-medium mb-3">What are your primary farming needs?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === 'inputs' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('inputs')}
                      >
                        Agricultural inputs (seeds, fertilizers)
                      </button>
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === 'equipment' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('equipment')}
                      >
                        Farm equipment
                      </button>
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === 'training' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('training')}
                      >
                        Technical training
                      </button>
                      <button
                        className={`p-3 border rounded-md ${
                          annualRevenue === 'marketing' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                        }`}
                        onClick={() => setAnnualRevenue('marketing')}
                      >
                        Market access
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Results Step */}
            {step === 5 && (
              <div className="space-y-6">
                {hasEligiblePrograms ? (
                  <div>
                    <div className="mb-4 p-3 bg-primary/10 border-l-4 border-l-primary rounded-r-md">
                      <p className="flex items-start">
                        <Check className="text-primary mr-2 mt-1 h-5 w-5" />
                        <span>Good news! Based on your responses, you're eligible for the following programs:</span>
                      </p>
                    </div>

                    <div className="space-y-4 mt-6">
                      {eligiblePrograms.map((program, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-lg">{program.name}</h3>
                              <Badge className="mt-1">{program.match}% Match</Badge>
                            </div>
                            <Button asChild variant="outline" size="sm">
                              <Link href={program.path}>
                                Learn More
                              </Link>
                            </Button>
                          </div>

                          <div className="mt-4">
                            <Button asChild>
                              <Link href={`${program.path}/apply`}>
                                Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 text-center">
                      <Button onClick={resetForm} variant="outline">
                        Start Over
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 p-3 bg-amber-50 border-l-4 border-l-amber-500 rounded-r-md">
                      <p className="flex items-start">
                        <AlertTriangle className="text-amber-500 mr-2 mt-1 h-5 w-5" />
                        <span>Based on your information, you may need some additional preparation before applying to BAIC programs.</span>
                      </p>
                    </div>

                    {programType === 'msme' && !businessRegistered && (
                      <div className="mt-6">
                        <h3 className="font-semibold text-lg mb-2">Business Registration Required</h3>
                        <p className="text-muted-foreground mb-4">Most BAIC programs require businesses to be registered. We recommend:</p>
                        <ul className="list-disc pl-5 space-y-2 mb-4">
                          <li>Registering your business name with the Registrar General's Department</li>
                          <li>Obtaining a business license from the Ministry of Finance</li>
                          <li>Setting up proper business banking accounts</li>
                        </ul>
                        <Button asChild variant="outline" className="mt-2">
                          <Link href="/resources/business-registration-guide">
                            View Business Registration Guide
                          </Link>
                        </Button>
                      </div>
                    )}

                    {programType === 'msme' && businessAge === 'idea' && (
                      <div className="mt-6">
                        <h3 className="font-semibold text-lg mb-2">Business Plan Development</h3>
                        <p className="text-muted-foreground mb-4">BAIC offers free business plan development assistance for new entrepreneurs:</p>
                        <Button asChild className="mt-2">
                          <Link href="/programs/msme-support/advisory">
                            Schedule Business Advisory Session
                          </Link>
                        </Button>
                      </div>
                    )}

                    <div className="mt-8 text-center">
                      <Button onClick={resetForm} variant="outline">
                        Start Over
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation buttons */}
            {step < 5 && (
              <div className="mt-8 flex justify-between">
                {step > 1 ? (
                  <Button onClick={prevStep} variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                ) : (
                  <div></div>
                )}
                <Button
                  onClick={nextStep}
                  disabled={
                    (step === 1 && !programType) ||
                    (step === 2 && programType === 'msme' && (!businessType || businessRegistered === null)) ||
                    (step === 2 && programType === 'farmer' && !farmType) ||
                    (step === 3 && programType === 'msme' && (!businessAge || !currentEmployees)) ||
                    (step === 3 && programType === 'farmer' && (!farmSize || !farmLocation)) ||
                    (step === 4 && !annualRevenue)
                  }
                >
                  {step === 4 ? 'See Results' : 'Continue'} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
