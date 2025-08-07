import ShipsComponent from "~/modules/ships";
import type { Route } from "./+types/ships";
import { useGetShips } from "application/services/ships/use-get-ships.service";
import AppLoading from "~/shared/loading";
import { ShipRepositoryImpl } from "infrastructure/repositories/ship.repository";
import AppError from "~/shared/error";
import AppEmpty from "~/shared/empty";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function ShipsPage() {
  const { data: ships = [], isLoading, isError, error } = useGetShips(new ShipRepositoryImpl());

   if (isLoading) {
      return <AppLoading />;
   }

   if (isError) {
      return <AppError msg={error.message} />;
   }

   if(!ships || ships.length == 0){
      return <AppEmpty />;
   }

  return <ShipsComponent ships={ships} />;
}
