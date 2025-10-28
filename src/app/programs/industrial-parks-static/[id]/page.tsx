import Link from "next/link";
import { parksData } from '../../industrial-parks/data';

// Generate static params for all park IDs
export function generateStaticParams() {
  return parksData.map(park => ({
    id: park.id
  }));
}

export default function ParkDetail({ params }: { params: { id: string } }) {
  const { id } = params;

  // Find the park by ID
  const park = parksData.find(p => p.id === id);

  if (!park) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <h1 className="text-3xl font-bold mb-2">Industrial Park Not Found</h1>
        <p className="mb-6 text-gray-600">
          The industrial park you're looking for could not be found.
        </p>
        <Link href="/programs/industrial-parks" className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90">
          <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Industrial Parks
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Link href="/programs/industrial-parks" className="inline-flex items-center text-primary hover:underline mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Industrial Parks
          </Link>

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <div className="inline-flex px-2 py-1 text-xs font-medium border rounded-full capitalize">
                {park.island.replace('-', ' ')}
              </div>
              <h1 className="text-3xl font-bold mb-1 mt-2">{park.name}</h1>
              <div className="flex items-center gap-2 text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{park.location}</span>
              </div>
            </div>
            <div>
              <Link
                href="/apply/industrial-space"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
              >
                Apply for Space
                <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-8">
          <div className="rounded-lg overflow-hidden bg-gray-100 h-[400px] mb-2">
            {park.image && (
              <img
                src={park.image}
                alt={`${park.name}`}
                className="object-cover w-full h-full"
              />
            )}
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="text-sm font-medium text-gray-500 mb-1">Total Units</div>
            <div className="text-2xl font-semibold">{park.totalUnits}</div>
          </div>

          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="text-sm font-medium text-gray-500 mb-1">Available Units</div>
            <div className="text-2xl font-semibold">
              {park.availableUnits > 0 ? park.availableUnits : 'None'}
            </div>
          </div>

          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="text-sm font-medium text-gray-500 mb-1">Response Time</div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>24-48 hrs</span>
            </div>
          </div>

          <div className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="text-sm font-medium text-gray-500 mb-1">Status</div>
            <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${park.availableUnits > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
              {park.availableUnits > 0 ? 'Units Available' : 'Fully Occupied'}
            </div>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-3">About This Industrial Park</h2>
          <p className="mb-4 text-gray-600">{park.description}</p>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Features</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mt-2">
              {park.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gray-50 border border-gray-100 p-8 rounded-lg text-center">
          <h2 className="text-2xl font-semibold mb-2">Ready to Secure Your Space?</h2>
          <p className="mb-6 max-w-2xl mx-auto text-gray-600">
            Apply now to lease space at {park.name}. Our team will guide you through the entire process.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/apply/industrial-space"
              className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-primary/90"
            >
              Apply for Space
            </Link>
            <Link
              href="/about/contact"
              className="inline-flex items-center px-6 py-3 border border-gray-200 rounded-md shadow-sm text-base font-medium bg-white hover:bg-gray-50"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
