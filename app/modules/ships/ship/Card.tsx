import type { Ship } from "core/entities/ship";
import { useNavigate } from "react-router";


interface Props {
    ship: Ship;
}

const ShipCard = ({ ship }: Props) => {
    const navigate = useNavigate();
    const {
        image,
        ship_name,
        ship_type,
        roles,
        active,
        year_built,
        home_port,
        weight_kg,
        ship_id,
        missions = []
    } = ship;

    function goDetailsPage(){
        navigate(`/ships/${ship_id}`)
    }

    return (
        <div onClick={goDetailsPage}  className="cursor-pointer bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full border border-gray-100">
            {/* Image with placeholder */}
            <div className="h-48 bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
                {image ? (
                    <img 
                        className="w-full h-full object-cover" 
                        src={image} 
                        alt={`${ship_name}`} 
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '';
                            (e.target as HTMLImageElement).className = 'hidden';
                        }}
                    />
                ) : (
                    <div className="text-center p-4">
                        <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        <p className="mt-2 text-gray-500 font-medium">No image available</p>
                    </div>
                )}
            </div>

            <div className="p-6 flex-grow flex flex-col">
                {/* Title and active indicator */}
                <div className="flex justify-between items-start mb-3">
                    <h2 className="text-xl font-bold text-gray-900 truncate">{ship_name}</h2>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {active ? 'Active' : 'Inactive'}
                    </span>
                </div>

                {/* Ship type and home port */}
                <div className="flex items-center mb-2">
                    <svg className="w-5 h-5 text-gray-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div className="min-w-0">
                        <p className="text-sm text-gray-800 truncate">{home_port || 'Port unknown'}</p>
                    </div>
                </div>

                {/* Roles */}
                <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">Roles</p>
                    <div className="flex flex-wrap gap-2">
                        {roles.length > 0 ? (
                            roles.map((role, index) => (
                                <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                    {role}
                                </span>
                            ))
                        ) : (
                            <span className="text-xs text-gray-500">No roles specified</span>
                        )}
                    </div>
                </div>

                {/* Key details */}
                <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-gray-500">Type</p>
                        <p className="font-medium">{ship_type || '-'}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Year Built</p>
                        <p className="font-medium">{year_built || '-'}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Weight</p>
                        <p className="font-medium">
                            {weight_kg ? `${Math.round(weight_kg / 1000)} tons` : '-'}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Missions</p>
                        <p className="font-medium">{missions.length || '0'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShipCard;