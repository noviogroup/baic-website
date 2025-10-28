import Link from "next/link";
import { parksData } from './data';

export default function IndustrialParks() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Industrial Parks & Facilities</h1>
            <p className="text-muted-foreground">Find and apply for industrial space in BAIC's facilities across The Bahamas</p>
          </div>
        </div>

        {/* Industrial Parks Listing */}
        <div className="space-y-8">
          {parksData.map((park) => (
            <div key={park.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="md:flex">
                <div className="md:w-1/3 h-48 md:h-auto bg-muted relative">
                  {park.image ? (
                    <img
                      src={park.image}
                      alt={park.name}
                      className="object-cover h-full w-full"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-muted">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="md:w-2/3 p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-sm text-muted-foreground capitalize">
                          {park.island.replace('-', ' ')}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold">{park.name}</h2>
                      <p className="text-sm text-muted-foreground mt-1">{park.location}</p>
                    </div>
                    <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${park.availableUnits > 0 ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      {park.availableUnits > 0 ? 'Space Available' : 'Fully Occupied'}
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-4 mb-4">{park.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {park.features.slice(0, 6).map((feature, idx) => (
                      <span key={idx} className="inline-flex text-xs bg-muted px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <span>
                        {park.availableUnits} of {park.totalUnits} units available
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>24-48 hour response time</span>
                    </div>
                  </div>
                  <div className="mt-6 text-right">
                    <Link
                      href={`/programs/industrial-parks-static/${park.id}`}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
                    >
                      View Details
                      <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Application Process */}
        <div className="mt-16 bg-muted/20 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Application Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4">
              <div className="bg-primary/10 w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-medium mb-2">Submit Application</h3>
              <p className="text-sm text-muted-foreground">
                Complete the online application form with details about your business and space requirements
              </p>
            </div>

            <div className="text-center p-4">
              <div className="bg-primary/10 w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-medium mb-2">Site Visit & Assessment</h3>
              <p className="text-sm text-muted-foreground">
                BAIC will arrange a site visit and assess your application based on business needs and compatibility
              </p>
            </div>

            <div className="text-center p-4">
              <div className="bg-primary/10 w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-medium mb-2">Approval & Lease Signing</h3>
              <p className="text-sm text-muted-foreground">
                Upon approval, sign the lease agreement and arrange for move-in to your new industrial space
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/apply/industrial-space"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary/90"
            >
              Apply for Industrial Space
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
