import { useQuery } from "@tanstack/react-query";
import type { Ship } from "core/entities/ship";
import type { ShipRepository } from "core/repositories/ship.repository";

export const useGetShipById = (shipId: string, repo: ShipRepository) => {
   return useQuery<Ship, Error>({
      queryKey: ['ship', shipId],
      queryFn: () => repo.getShipById(shipId),
      enabled: !!shipId,
   });
};