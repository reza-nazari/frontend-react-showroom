import type { Ship } from "core/entities/ship";
import { FiAnchor, FiArrowLeft, FiCalendar, FiLayers, FiMapPin } from "react-icons/fi";
import { GiWeight } from "react-icons/gi";
import { useNavigate } from "react-router";

type Props = {
   ship: Ship
}

function ShipDetailComponent({ship}: Props) {
   const navigate = useNavigate();
   return (
      <div className="min-h-screen bg-gray-50">
         {/* Header */}
         <header className="bg-white shadow-sm">
         <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex items-center">
            <button
               onClick={() => navigate(-1)}
               className="mr-4 p-2 rounded-full hover:bg-gray-100"
            >
               <FiArrowLeft className="text-gray-600" />
            </button>
            <div>
               <h1 className="text-2xl font-bold text-gray-900">{ship.ship_name}</h1>
               <p className="text-gray-600">{ship.ship_type}</p>
            </div>
            <span className={`ml-auto px-3 py-1 rounded-full text-sm font-medium ${ship.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
               {ship.active ? 'Active' : 'Inactive'}
            </span>
         </div>
         </header>

         {/* Main Content */}
         <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Image and Basic Info */}
            <div className="lg:col-span-1">
               <div className="bg-white rounded-lg shadow overflow-hidden">
               {ship.image ? (
                  <img
                     src={ship.image}
                     alt={ship.ship_name}
                     className="w-full h-64 object-cover"
                     onError={(e) => {
                     (e.target as HTMLImageElement).src = '';
                     (e.target as HTMLImageElement).className = 'hidden';
                     }}
                  />
               ) : (
                  <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                     <FiAnchor className="text-gray-400 text-4xl" />
                  </div>
               )}
               
               <div className="p-6">
                  <h2 className="text-lg font-medium mb-4">Vessel Information</h2>
                  
                  <div className="space-y-4">
                     <div className="flex items-start">
                     <FiMapPin className="text-gray-500 mt-1 mr-3 flex-shrink-0" />
                     <div>
                        <p className="text-sm text-gray-500">Home Port</p>
                        <p className="font-medium">{ship.home_port || 'Not specified'}</p>
                     </div>
                     </div>
                     
                     <div className="flex items-start">
                     <FiCalendar className="text-gray-500 mt-1 mr-3 flex-shrink-0" />
                     <div>
                        <p className="text-sm text-gray-500">Year Built</p>
                        <p className="font-medium">{ship.year_built || 'Unknown'}</p>
                     </div>
                     </div>
                     
                     <div className="flex items-start">
                     <GiWeight className="text-gray-500 mt-1 mr-3 flex-shrink-0" />
                     <div>
                        <p className="text-sm text-gray-500">Weight</p>
                        <p className="font-medium">
                           {ship.weight_kg ? `${Math.round(ship.weight_kg / 1000)} metric tons` : 'Unknown'}
                        </p>
                     </div>
                     </div>
                     
                     {ship.imo && (
                     <div className="flex items-start">
                        <FiLayers className="text-gray-500 mt-1 mr-3 flex-shrink-0" />
                        <div>
                           <p className="text-sm text-gray-500">IMO Number</p>
                           <p className="font-medium">{ship.imo}</p>
                        </div>
                     </div>
                     )}
                  </div>
               </div>
               </div>
            </div>

            {/* Right Column - Detailed Info */}
            <div className="lg:col-span-2 space-y-6">
               {/* Roles Section */}
               <div className="bg-white rounded-lg shadow overflow-hidden">
               <div className="p-6">
                  <h2 className="text-lg font-medium mb-4">Roles & Capabilities</h2>
                  <div className="flex flex-wrap gap-2">
                     {ship.roles?.length > 0 ? (
                     ship.roles.map((role, index) => (
                        <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                           {role}
                        </span>
                     ))
                     ) : (
                     <p className="text-gray-500">No roles specified</p>
                     )}
                  </div>
               </div>
               </div>

               {/* Missions Section */}
               {ship.missions?.length > 0 && (
               <div className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="p-6">
                     <h2 className="text-lg font-medium mb-4">Mission History</h2>
                     <div className="space-y-4">
                     {ship.missions.map((mission, index) => (
                        <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                           <h3 className="font-medium">{mission.name}</h3>
                           <p className="text-sm text-gray-600">Flight #{mission.flight}</p>
                        </div>
                     ))}
                     </div>
                  </div>
               </div>
               )}

               {/* Technical Details */}
               <div className="bg-white rounded-lg shadow overflow-hidden">
               <div className="p-6">
                  <h2 className="text-lg font-medium mb-4">Technical Specifications</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                     <p className="text-sm text-gray-500">Ship Model</p>
                     <p className="font-medium">{ship.ship_model || 'Not specified'}</p>
                     </div>
                     <div>
                     <p className="text-sm text-gray-500">Class</p>
                     <p className="font-medium">{ship.class || 'Not specified'}</p>
                     </div>
                     <div>
                     <p className="text-sm text-gray-500">ABS Number</p>
                     <p className="font-medium">{ship.abs || 'Not specified'}</p>
                     </div>
                     <div>
                     <p className="text-sm text-gray-500">MMSI</p>
                     <p className="font-medium">{ship.mmsi || 'Not specified'}</p>
                     </div>
                  </div>
               </div>
               </div>

               {/* External Link */}
               {ship.url && (
               <div className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="p-6">
                     <a
                     href={ship.url}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="inline-flex items-center text-blue-600 hover:text-blue-800"
                     >
                     View on MarineTraffic
                     <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                     </svg>
                     </a>
                  </div>
               </div>
               )}
            </div>
         </div>
         </main>
      </div>
   );
}

export default ShipDetailComponent;