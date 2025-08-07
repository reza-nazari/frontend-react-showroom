import { useGetShipById } from "application/services/ships/use-get-ship-by-id.service";
import { FiAlertCircle } from "react-icons/fi";
import { useNavigate, useParams } from "react-router";
import type { Route } from "./+types/ship";
import AppLoading from "~/shared/loading";
import ShipDetailComponent from "~/modules/ships/ship";
import { ShipRepositoryImpl } from "infrastructure/repositories/ship.repository";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "New React Router App" },
		{ name: "description", content: "Welcome to React Router!" },
	];
}

export default function ShipsPage() {
	const { shipId } = useParams();
	const navigate = useNavigate();
	const { data: ship, isLoading, isError } = useGetShipById(shipId ?? "", new ShipRepositoryImpl());

	if (isLoading) {
		return <AppLoading />;
	}

	if (isError || !ship) {
		return (
			<div className="min-h-screen flex items-center justify-center">
			<div className="text-center p-6 max-w-md">
				<FiAlertCircle className="mx-auto text-red-500 text-4xl mb-4" />
				<h2 className="text-xl font-bold mb-2">Ship Not Found</h2>
				<p className="text-gray-600 mb-4">We couldn't find details for this vessel.</p>
				<button
					onClick={() => navigate(-1)}
					className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
				>
					Back to Fleet
				</button>
			</div>
			</div>
		);
	}

	
  return <ShipDetailComponent ship={ship} />;
}
